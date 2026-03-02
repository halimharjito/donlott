const express = require("express");
const { exec } = require("child_process");
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static("public"));

app.post("/download", (req, res) => {
    const url = req.body.url;

    if (!url.includes("facebook.com")) {
        return res.send("Invalid URL");
    }

    exec(`yt-dlp -f best -g "${url}"`, (error, stdout) => {
        if (error || !stdout) {
            return res.send("Gagal ambil video");
        }

        const videoUrl = stdout.trim();

        res.setHeader("Content-Disposition", "attachment; filename=video.mp4");
        res.setHeader("Content-Type", "video/mp4");

        require("https").get(videoUrl, stream => {
            stream.pipe(res);
        });
    });
});

app.listen(3000, () => {
    console.log("jalan di http://localhost:3000");
});
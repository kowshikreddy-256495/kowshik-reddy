const express = require("express");
const multer = require("multer");
const fs = require("fs");
const pdfParse = require("pdf-parse");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.static("public"));

const upload = multer({ dest: "uploads/" });

// 🧠 AntiGravity Logic (makes content "light")
function antiGravityExplain(text) {
    let lines = text.split(".").slice(0, 15);

    // Simplify + highlight
    let simplified = lines.map(line => {
        let l = line.trim();

        // highlight keywords
        l = l.replace(/important|definition|formula|process/gi, "🔥 $&");

        return "✨ " + l;
    });

    return simplified.join("\n");
}

// 🧠 Explain like a kid
function explainLikeKid(text) {
    return text
        .split(".")
        .slice(0, 5)
        .map(line => "👉 In simple words: " + line.trim())
        .join("\n");
}

// ❓ Question Generator
function generateQuestions(text) {
    return text
        .split(".")
        .slice(0, 5)
        .map(line => "❓ What is " + line.trim() + "?")
        .join("\n");
}

app.post("/upload", upload.single("pdf"), async (req, res) => {
    try {
        const buffer = fs.readFileSync(req.file.path);
        const data = await pdfParse(buffer);

        res.json({
            simplified: antiGravityExplain(data.text),
            kid: explainLikeKid(data.text),
            questions: generateQuestions(data.text)
        });

        fs.unlinkSync(req.file.path);
    } catch (err) {
        res.status(500).send("Error processing PDF");
    }
});

app.listen(3000, () => {
    console.log("🚀 AntiGravity Server running at http://localhost:3000");
});

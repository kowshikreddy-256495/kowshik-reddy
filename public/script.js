let globalData = {};

async function uploadPDF() {
    const file = document.getElementById("pdfFile").files[0];

    if (!file) {
        alert("Upload PDF first!");
        return;
    }

    const formData = new FormData();
    formData.append("pdf", file);

    const response = await fetch("/upload", {
        method: "POST",
        body: formData
    });

    const data = await response.json();
    globalData = data;

    document.getElementById("output").innerText = data.simplified;
}

// 👶 Simple explanation
function showKid() {
    document.getElementById("output").innerText = globalData.kid;
}

// ❓ Questions
function showQuestions() {
    document.getElementById("output").innerText = globalData.questions;
}

// 🔊 Voice
function speakText() {
    let text = document.getElementById("output").innerText;
    let speech = new SpeechSynthesisUtterance(text);
    speechSynthesis.speak(speech);
}

// 📥 Download
function downloadText() {
    const text = document.getElementById("output").innerText;
    const blob = new Blob([text], { type: "text/plain" });

    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "notes.txt";
    link.click();
}

// 📌 Summary
function getSummary() {
    let text = document.getElementById("output").innerText;
    document.getElementById("output").innerText =
        text.split("\n").slice(0, 5).join("\n");
}

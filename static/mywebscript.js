/**
 * mywebscript.js
 * Handles the emotion analysis request and updates the UI with results.
 */

/**
 * Sends the user's text to the /emotionDetector endpoint and displays results.
 */
function analyzeEmotion() {
    const text = document.getElementById("textToAnalyze").value.trim();
    const outputEl = document.getElementById("output");
    const resultBox = document.getElementById("resultBox");
    const emotionBars = document.getElementById("emotionBars");

    resultBox.style.display = "block";
    emotionBars.style.display = "none";
    outputEl.innerHTML = '<span class="loading">Analyzing...</span>';

    fetch(`/emotionDetector?textToAnalyze=${encodeURIComponent(text)}`)
        .then(response => response.text())
        .then(data => {
            outputEl.textContent = data;

            if (data.startsWith("Invalid text")) {
                outputEl.className = "error-msg";
                emotionBars.style.display = "none";
                return;
            }

            outputEl.className = "";

            // Parse emotion scores from the response string
            const angerMatch   = data.match(/'anger':\s*([\d.]+)/);
            const disgustMatch = data.match(/'disgust':\s*([\d.]+)/);
            const fearMatch    = data.match(/'fear':\s*([\d.]+)/);
            const joyMatch     = data.match(/'joy':\s*([\d.]+)/);
            const sadnessMatch = data.match(/'sadness':\s*([\d.]+)/);
            const dominantMatch = data.match(/dominant emotion is (\w+)/);

            if (angerMatch && joyMatch) {
                const scores = {
                    anger:   parseFloat(angerMatch[1]),
                    disgust: parseFloat(disgustMatch[1]),
                    fear:    parseFloat(fearMatch[1]),
                    joy:     parseFloat(joyMatch[1]),
                    sadness: parseFloat(sadnessMatch[1]),
                };

                ["anger", "disgust", "fear", "joy", "sadness"].forEach(emotion => {
                    const pct = (scores[emotion] * 100).toFixed(1);
                    document.getElementById(`${emotion}-bar`).style.width = `${pct}%`;
                    document.getElementById(`${emotion}-val`).textContent = scores[emotion].toFixed(4);
                });

                const dominant = dominantMatch ? dominantMatch[1] : "";
                const tag = document.getElementById("dominantTag");
                tag.innerHTML = dominant
                    ? `<span class="dominant-tag">Dominant: ${dominant}</span>`
                    : "";

                emotionBars.style.display = "block";
            }
        })
        .catch(err => {
            outputEl.textContent = "Error: Could not connect to the server.";
            outputEl.className = "error-msg";
        });
}

// Allow pressing Enter (Ctrl+Enter) to submit
document.addEventListener("DOMContentLoaded", () => {
    const textarea = document.getElementById("textToAnalyze");
    if (textarea) {
        textarea.addEventListener("keydown", (e) => {
            if (e.key === "Enter" && e.ctrlKey) {
                analyzeEmotion();
            }
        });
    }
});

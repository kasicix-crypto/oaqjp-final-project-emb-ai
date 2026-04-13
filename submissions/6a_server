"""Flask web server for the Emotion Detection application."""
from flask import Flask, render_template, request
from EmotionDetection import emotion_detector

app = Flask(__name__)


@app.route("/")
def render_index_page():
    """Render the main index page of the application."""
    return render_template("index.html")


@app.route("/emotionDetector")
def emotion_detector_route():
    """
    Process the text provided by the user and return emotion analysis results.

    Retrieves the text from the request arguments, runs emotion detection,
    and returns a formatted response string. Returns an error message if
    the input text is blank or invalid.
    """
    text_to_analyze = request.args.get("textToAnalyze")
    result = emotion_detector(text_to_analyze)

    if result["dominant_emotion"] is None:
        return "Invalid text! Please try again!"

    response = (
        f"For the given statement, the system response is "
        f"'anger': {result['anger']}, "
        f"'disgust': {result['disgust']}, "
        f"'fear': {result['fear']}, "
        f"'joy': {result['joy']} and "
        f"'sadness': {result['sadness']}. "
        f"The dominant emotion is {result['dominant_emotion']}."
    )
    return response


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)

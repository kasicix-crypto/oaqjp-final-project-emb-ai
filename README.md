# Final project

## AI-Based Emotion Detection Web Application

An AI-powered web application that performs emotion analytics on customer feedback text using Watson NLP libraries.

## Overview

This application detects emotions (anger, disgust, fear, joy, sadness) in text input and identifies the dominant emotion. It is built as part of the IBM AI Application Development and Deployment course final project.

## Project Structure

```
final_project/
├── EmotionDetection/
│   ├── __init__.py
│   └── emotion_detection.py
├── templates/
│   └── index.html
├── static/
│   └── mywebscript.js
├── server.py
├── test_emotion_detection.py
└── README.md
```

## Technologies Used

- Python 3
- Flask (web framework)
- Watson NLP (Emotion Predict API)
- HTML / CSS / JavaScript

## Setup & Running

1. Install dependencies:
   ```bash
   pip install flask requests
   ```

2. Run the Flask server:
   ```bash
   python server.py
   ```

3. Open your browser and navigate to `http://localhost:5000`

## Running Unit Tests

```bash
python -m pytest test_emotion_detection.py -v
```

Or using unittest directly:

```bash
python -m unittest test_emotion_detection.py
```

## Static Code Analysis

```bash
pylint server.py
```

## API Endpoint

- `GET /emotionDetector?textToAnalyze=<your text>` — Returns emotion scores and the dominant emotion.

## Error Handling

- Blank or invalid input returns: `Invalid text! Please try again!`
- All emotion values are set to `None` when the Watson NLP API returns a 400 status code.

## Author

Built using IBM Watson NLP Embeddable AI Libraries.  
Licensed under Apache 2.0.

from flask import Flask, request, jsonify
from flask_cors import CORS
from ultralytics import YOLO

app = Flask(__name__)
CORS(app)

# Load YOLOv8 model
model = YOLO("best.pt")


@app.route("/predict", methods=["POST"])
def predict():
    try:
        file = request.files["file"]

        path = "temp.jpg"
        file.save(path)

        # Run prediction
        results = model(path)
        result = results[0]

        # Default values
        prediction = "Normal"
        confidence = 0.0

        # If any abnormality detected
        if len(result.boxes) > 0:
            cls_id = int(result.boxes.cls[0].item())
            prediction = result.names[cls_id]

            confidence = round(
                float(result.boxes.conf[0].item()) * 100,
                2
            )

        return jsonify({
            "result": prediction,
            "confidence": confidence
        })

    except Exception as e:
        return jsonify({
            "result": "Error",
            "confidence": 0,
            "error": str(e)
        }), 500


if __name__ == "__main__":
    app.run(debug=True)
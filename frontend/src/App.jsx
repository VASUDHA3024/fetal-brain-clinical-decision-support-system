// src/App.jsx

import { useState } from "react";
import "./App.css";

export default function App() {
  const [image, setImage] = useState(null);
  const [result, setResult] = useState("");
  const [confidence, setConfidence] = useState("");

  const handleImage = async (e) => {
    const file = e.target.files[0];

    if (!file) return;

    // Show uploaded image preview
    setImage(URL.createObjectURL(file));

    // Clear previous result
    setResult("");
    setConfidence("");

    // Prepare form data
    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch("http://127.0.0.1:5000/predict", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      // Save prediction result
      setResult(data.result + " Detected");

      // Save confidence only if not Normal
      if (
        data.result &&
        data.result.toLowerCase() !== "normal"
      ) {
        setConfidence(data.confidence);
      } else {
        setConfidence("");
      }
    } catch (error) {
      setResult("Backend not connected");
      setConfidence("");
    }
  };

  // Convert text to Title Case
  const toTitleCase = (text) => {
    return text
      .split(" ")
      .map(
        (word) =>
          word.charAt(0).toUpperCase() +
          word.slice(1).toLowerCase()
      )
      .join(" ");
  };

  return (
    <div className="main">
      {/* Sidebar */}
      <div className="sidebar">
        <h2>FBAD</h2>
        <p>Fetal Brain AI</p>

        <div className="model-box">
          <h3>AI Model Status</h3>
          <p>🟢 Active</p>
          <p>YOLOv8 (best.pt)</p>
          <h2>94%</h2>
          <span>mAP50 Accuracy</span>
        </div>
      </div>

      {/* Main Content */}
      <div className="content">
        <h1>Fetal Brain Abnormality Detection System</h1>

        {/* Metric Cards */}
        <div className="cards">
          <div className="card blue">
            <h3>Accuracy</h3>
            <p>94%</p>
          </div>

          <div className="card green">
            <h3>Precision</h3>
            <p>90.1%</p>
          </div>

          <div className="card orange">
            <h3>Recall</h3>
            <p>87.1%</p>
          </div>
        </div>

        {/* Upload Section */}
        <div className="upload-box">
          <h2>Upload Ultrasound Scan</h2>

          <input type="file" accept="image/*" onChange={handleImage} />

          {/* Uploaded Image Preview */}
          {image && (
            <img
              src={image}
              alt="scan"
              className="preview"
            />
          )}

          {/* Prediction Result */}
          {result && (
            <div className="result-box">
              <h2>Prediction Result</h2>

              <p>{toTitleCase(result)}</p>

              {confidence !== "" && (
                <p>Confidence Score: {confidence}%</p>
              )}
            </div>
          )}

          {/* Baby Image */}
          <div className="baby-card">
            <img
              src="/baby.jpg"
              alt="baby"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
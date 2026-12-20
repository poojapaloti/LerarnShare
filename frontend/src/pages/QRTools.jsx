
import React, { useState, useEffect } from "react";
import { QRCodeCanvas } from "qrcode.react";
import { Html5QrcodeScanner } from "html5-qrcode";

export default function QRTools() {
  const [value, setValue] = useState("https://learnshare.example");
  const [scan, setScan] = useState(false);
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!scan) return;

    const scanner = new Html5QrcodeScanner(
      "learnshare-qr-reader",
      {
        fps: 10,
        qrbox: { width: 220, height: 220 }
      },
      false
    );

    scanner.render(
      (decodedText) => {
        setResult(decodedText);
        setScan(false);
        scanner.clear().catch(() => {});
      },
      () => {
        // Ignore normal QR decoding attempts.
      }
    );

    return () => {
      scanner.clear().catch(() => {});
    };
  }, [scan]);

  function downloadQR() {
    const canvas = document.querySelector("#learnshare-qr canvas");

    if (!canvas) {
      setError("QR code is not available.");
      return;
    }

    const link = document.createElement("a");
    link.download = "learnshare-qr.png";
    link.href = canvas.toDataURL("image/png");
    link.click();

    setError("");
  }

  function toggleScanner() {
    setResult("");
    setError("");
    setScan((previous) => !previous);
  }

  return (
    <div className="dashboard-page">
      <h1>QR Generator & Scanner</h1>
      <p>Create QR codes for course links and scan existing QR codes.</p>

      {error && (
        <div className="error-message">{error}</div>
      )}

      <div className="dashboard-grid">

        <section className="content-card">
          <h2>Generate QR Code</h2>

          <input
            type="text"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Enter text or URL"
          />

          <div
            id="learnshare-qr"
            style={{
              padding: 20,
              display: "flex",
              justifyContent: "center"
            }}
          >
            <QRCodeCanvas
              value={value || " "}
              size={220}
              includeMargin
            />
          </div>

          <button
            type="button"
            className="primary-btn"
            onClick={downloadQR}
          >
            Download QR
          </button>
        </section>

        <section className="content-card">
          <h2>Scan QR Code</h2>

          <button
            type="button"
            className="primary-btn"
            onClick={toggleScanner}
          >
            {scan ? "Stop Scanner" : "Start Camera Scanner"}
          </button>

          <div
            id="learnshare-qr-reader"
            style={{ marginTop: 16 }}
          />

          {result && (
            <div className="success-message" role="status">
              ✓ QR Scanned Successfully!
              <p>{result}</p>
            </div>
          )}
        </section>

      </div>
    </div>
  );
}

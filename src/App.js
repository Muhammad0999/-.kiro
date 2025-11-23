import React, { useState } from 'react';
import './App.css';

function App() {
  const [color, setColor] = useState('#3498db');
  const [copiedMessage, setCopiedMessage] = useState('');

  const handleColorChange = (e) => {
    setColor(e.target.value);
    setCopiedMessage('');
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(color);
    setCopiedMessage('Color copied!');
    setTimeout(() => setCopiedMessage(''), 2000);
  };

  const rgbColor = hexToRgb(color);

  return (
    <div className="App">
      <div className="container">
        <h1>Color Picker</h1>
        <p className="subtitle">Choose any color shade you like</p>
        
        <div className="color-preview" style={{ backgroundColor: color }}>
          <div className="color-overlay">
            <span className="color-text">{color}</span>
          </div>
        </div>

        <div className="picker-section">
          <input
            type="color"
            value={color}
            onChange={handleColorChange}
            className="color-input"
          />
          <button onClick={copyToClipboard} className="copy-btn">
            Copy Color
          </button>
        </div>

        {copiedMessage && <p className="copied-message">{copiedMessage}</p>}

        <div className="color-info">
          <div className="info-item">
            <span className="label">HEX:</span>
            <span className="value">{color}</span>
          </div>
          <div className="info-item">
            <span className="label">RGB:</span>
            <span className="value">{rgbColor}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? `rgb(${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)})`
    : null;
}

export default App;

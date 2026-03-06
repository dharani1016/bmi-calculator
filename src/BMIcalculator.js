import React, { useState } from "react";
import "./bmi.css";

const BMICalculator = () => {

  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const [status, setStatus] = useState("");

  const calculateBMI = (e) => {
    e.preventDefault();

    const h = height / 100;
    const bmiValue = weight / (h * h);

    setBmi(bmiValue.toFixed(2));

    if (bmiValue < 18.5) {
      setStatus("Underweight");
    } else if (bmiValue < 24.9) {
      setStatus("Normal Weight");
    } else if (bmiValue < 29.9) {
      setStatus("Overweight");
    } else {
      setStatus("Obese");
    }
  };

  return (
    <div className="bmi-container">

      <h1>BMI Calculator</h1>

      <form onSubmit={calculateBMI}>

        <input
          type="number"
          placeholder="Height (cm)"
          value={height}
          onChange={(e) => setHeight(e.target.value)}
        />

        <input
          type="number"
          placeholder="Weight (kg)"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
        />

        <button type="submit">Calculate BMI</button>

      </form>

      {bmi && (
        <div className="result">
          <h3>Your BMI: {bmi}</h3>
          <p>Status: {status}</p>
        </div>
      )}

    </div>
  );
};

export default BMICalculator;
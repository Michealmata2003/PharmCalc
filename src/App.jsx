import { useState } from "react";
import { askGemini } from "./gemini";
import PatientForm from "./components/PatientForm";
import ResultCard from "./components/ResultCard";
import "./App.css";

export default function App() {
  const [form, setForm] = useState({ drug: "", weight: "", age: "", condition: "" });
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleCalculate = async () => {
    if (!form.drug || !form.weight || !form.age) {
      setError("Please fill in drug name, weight and age.");
      return;
    }
    setError("");
    setLoading(true);
    setResult("");

    const prompt = `
      Patient details:
      - Drug: ${form.drug}
      - Weight: ${form.weight} kg
      - Age: ${form.age} years
      - Condition: ${form.condition || "not specified"}
      Calculate the appropriate dosage for this patient and explain the reasoning clearly.
      Include: recommended dose, frequency, max daily dose, and any warnings.
      Keep it clear and structured.
    `;
    const systemPrompt = `You are an expert clinical pharmacist. 
    Provide accurate drug dosage calculations based on patient details. 
    Always include a disclaimer that this is for educational purposes only 
    and a licensed professional should be consulted.`;

    const answer = await askGemini(prompt, systemPrompt);
    setResult(answer);
    setLoading(false);
  };

  return (
    <div className="app">
      <div className="bg-grid" />
      <div className="container">
        <header className="header">
          <div className="logo">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="22" height="22">
              <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
            </svg>
            PharmCalc
          </div>
          <div className="header-tag">AI-Powered</div>
        </header>

        <div className="hero">
          <h1 className="hero-title">Drug Dosage<br /><span>Calculator</span></h1>
          <p className="hero-sub">Clinical-grade dosage guidance powered by AI. Enter patient details below for an instant recommendation.</p>
        </div>

        <div className="main-grid">
          <PatientForm
            form={form}
            onChange={handleChange}
            onSubmit={handleCalculate}
            loading={loading}
            error={error}
          />
          <ResultCard result={result} />
        </div>

        <footer className="footer">
          Built by a pharmacy student who codes · For educational purposes only
        </footer>
      </div>
    </div>
  );
}
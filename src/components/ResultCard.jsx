import ReactMarkdown from "react-markdown";

export default function ResultCard({ result }) {
  if (!result) return null;
  return (
    <div className="result-card">
      <div className="result-header">
        <div className="result-badge">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
            <polyline points="22,4 12,14.01 9,11.01"/>
          </svg>
          AI Recommendation
        </div>
        <span className="result-disclaimer">Educational use only</span>
      </div>
      <div className="result-body">
        <ReactMarkdown>{result}</ReactMarkdown>
      </div>
    </div>
  );
}
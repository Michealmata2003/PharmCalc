import { useState } from "react";

export default function DrugSearch({ value, onChange }) {
  const [suggestions, setSuggestions] = useState([]);
  const [focused, setFocused] = useState(false);

  const searchDrugs = async (query) => {
    if (query.length < 2) return setSuggestions([]);
    try {
      const res = await fetch(
        `https://api.fda.gov/drug/label.json?search=openfda.brand_name:"${query}"&limit=6`
      );
      const data = await res.json();
      const names = data.results
        ?.map((r) => r.openfda?.brand_name?.[0])
        .filter(Boolean) || [];
      setSuggestions(names);
    } catch {
      setSuggestions([]);
    }
  };

  return (
    <div className="field-wrap">
      <label className="field-label">Drug Name</label>
      <div className="input-icon-wrap">
        <svg className="field-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
        </svg>
        <input
          className="field-input"
          placeholder="Search drug name..."
          value={value}
          autoComplete="off"
          onFocus={() => setFocused(true)}
          onBlur={() => setTimeout(() => setFocused(false), 150)}
          onChange={(e) => {
            onChange(e.target.value);
            searchDrugs(e.target.value);
          }}
        />
      </div>
      {focused && suggestions.length > 0 && (
        <div className="dropdown">
          {suggestions.map((s, i) => (
            <div
              key={i}
              className="dropdown-item"
              onClick={() => {
                onChange(s);
                setSuggestions([]);
              }}
            >
              <span className="dropdown-pill">Rx</span>
              {s}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
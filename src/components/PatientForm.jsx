import DrugSearch from "./DrugSearch";

export default function PatientForm({ form, onChange, onSubmit, loading, error }) {
  return (
    <div className="form-section">
      <div className="section-label">
        <span className="section-num">01</span>
        Patient & Drug Info
      </div>

      <DrugSearch
        value={form.drug}
        onChange={(val) => onChange("drug", val)}
      />

      <div className="field-row">
        <div className="field-wrap">
          <label className="field-label">Weight</label>
          <div className="input-icon-wrap">
            <svg className="field-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/>
            </svg>
            <input
              className="field-input"
              type="number"
              placeholder="kg"
              value={form.weight}
              onChange={(e) => onChange("weight", e.target.value)}
            />
          </div>
        </div>

        <div className="field-wrap">
          <label className="field-label">Age</label>
          <div className="input-icon-wrap">
            <svg className="field-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
            </svg>
            <input
              className="field-input"
              type="number"
              placeholder="years"
              value={form.age}
              onChange={(e) => onChange("age", e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="field-wrap">
        <label className="field-label">Condition / Indication</label>
        <div className="input-icon-wrap">
          <svg className="field-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14,2 14,8 20,8"/>
          </svg>
          <input
            className="field-input"
            placeholder="e.g. bacterial infection, hypertension..."
            value={form.condition}
            onChange={(e) => onChange("condition", e.target.value)}
          />
        </div>
      </div>

      {error && <p className="error-msg">{error}</p>}

      <button
        className={`calc-btn ${loading ? "loading" : ""}`}
        onClick={onSubmit}
        disabled={loading}
      >
        {loading ? (
          <>
            <span className="spinner" />
            Analysing...
          </>
        ) : (
          <>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
              <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
            </svg>
            Calculate Dosage
          </>
        )}
      </button>
    </div>
  );
}
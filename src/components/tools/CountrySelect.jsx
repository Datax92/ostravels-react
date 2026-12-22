import { REGION_NAMES } from "../../data/toolCountries.generated";

// Native <select> grouped by region — accessible and fast on mobile.
export default function CountrySelect({ id, label = "Destination country", countries, value, onChange }) {
  return (
    <div className="tool__field">
      <label htmlFor={id}>{label}</label>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="">Select a country…</option>
        {REGION_NAMES.map((r) => {
          const list = countries.filter((c) => c.region === r);
          if (!list.length) return null;
          return (
            <optgroup key={r} label={r}>
              {list.map((c) => (
                <option key={c.key} value={c.key}>{c.name}</option>
              ))}
            </optgroup>
          );
        })}
      </select>
    </div>
  );
}

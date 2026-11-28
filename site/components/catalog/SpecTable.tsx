// Turns spec keys like "frequency_max_ghz" into readable rows.
const UNIT_SUFFIXES: Record<string, string> = { ghz: "GHz", mhz: "MHz", ohms: "Ω", db: "dB", m: "m", mm: "mm", k: "K" };

function label(key: string) {
  const parts = key.split("_");
  const last = parts[parts.length - 1];
  const unit = UNIT_SUFFIXES[last];
  const words = (unit ? parts.slice(0, -1) : parts).join(" ");
  return { text: words.charAt(0).toUpperCase() + words.slice(1), unit };
}

export function SpecTable({ specs }: { specs: Record<string, unknown> }) {
  const entries = Object.entries(specs);
  if (!entries.length) return null;
  return (
    <div className="wrap">
      <table className="specs">
        <tbody>
          {entries.map(([key, value]) => {
            const { text, unit } = label(key);
            const shown = Array.isArray(value) ? value.join(", ") : String(value);
            return (
              <tr key={key}>
                <th scope="row">{text}</th>
                <td>{shown}{unit ? ` ${unit}` : ""}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

import type { Option } from "./schema";

// Builds a part number from a pattern like "EX-ATT-{connector}-{value}" and chosen option codes.
export function buildPartNumber(pattern: string, choices: Record<string, string>): string {
  return pattern.replace(/\{(\w+)\}/g, (_, key) => choices[key] ?? `{${key}}`);
}

// Reverses the pattern: given a part number, returns the option codes, or null if it doesn't match.
export function decodePartNumber(
  pattern: string,
  options: Option[],
  partNumber: string,
): Record<string, string> | null {
  const keys: string[] = [];
  const escaped = pattern.replace(/[.*+?^$()|[\]\\]/g, "\\$&");
  const regex = escaped.replace(/\\?\{(\w+)\\?\}/g, (_, key) => {
    keys.push(key);
    const codes = options.find((o) => o.key === key)?.values.map((v) => v.code.replace(/[.*+?^$()|[\]\\]/g, "\\$&"));
    return codes?.length ? `(${codes.join("|")})` : "(.+?)";
  });
  const match = new RegExp(`^${regex}$`, "i").exec(partNumber.trim());
  if (!match) return null;
  return Object.fromEntries(keys.map((k, i) => [k, match[i + 1].toUpperCase()]));
}

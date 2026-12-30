// The export stores counts inside prose. Use the original integers to avoid
// rounding the engine's three-decimal intermediate value a second time.
export function marketContext(page: { market_context: string; saturation_data: string; spend_data: string }) {
  const { market_context: context, saturation_data: saturation, spend_data: spend } = page;
  const operators = saturation.match(/\blists ([\d,]+) .*? operators? in \d{5}\b/);
  const households = spend.match(/\bApplied to ([\d,]+) households\b/);
  if (!operators || !households) return context;

  const count = Number(operators[1].replaceAll(",", ""));
  const total = Number(households[1].replaceAll(",", ""));
  if (!Number.isSafeInteger(count * 1_000_000) || !Number.isSafeInteger(total) || count <= 0 || total <= 0) return context;

  // Round once, half up, in hundredths of an operator per 10,000 households.
  const hundredths = Math.round((count * 1_000_000) / total);
  const rate = (hundredths / 100).toFixed(2);
  const corrected = saturation.replace(/that is [\d.]+ operators per 10,000 households/,
    `that is ${rate} operators per 10,000 households`);
  return context.replace(saturation, () => corrected);
}

export default function RatesCredit({ updated }) {
  return (
    <p className="tool__note">
      {updated ? `Rates updated ${updated}. ` : ""}
      <a href="https://www.exchangerate-api.com" target="_blank" rel="noopener noreferrer">Rates by Exchange Rate API</a>.
      Banks and exchange companies add their own margin.
    </p>
  );
}

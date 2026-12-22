import { useEffect, useState } from "react";

// Daily exchange rates from ExchangeRate-API's free endpoint (no key needed).
// Their terms ask for the credit link in <RatesCredit />, so keep it visible.
const URL = "https://open.er-api.com/v6/latest/PKR";
let cache = null;

// → { status: "loading" | "ready" | "error", updated, toPkr(code) }
export function useRates() {
  const [data, setData] = useState(cache);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (cache) return undefined;
    let live = true;
    fetch(URL)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(r.status))))
      .then((j) => {
        if (j.result !== "success" || !j.rates) throw new Error("bad response");
        cache = { rates: j.rates, updated: new Date(j.time_last_update_unix * 1000) };
        if (live) setData(cache);
      })
      .catch(() => live && setFailed(true));
    return () => { live = false; };
  }, []);

  return {
    status: data ? "ready" : failed ? "error" : "loading",
    updated: data ? data.updated.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) : null,
    toPkr: (code) => (code === "PKR" ? 1 : data?.rates[code] ? 1 / data.rates[code] : null),
  };
}

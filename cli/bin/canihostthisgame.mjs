#!/usr/bin/env node
const [command, first, second, currency = "USD"] = process.argv.slice(2);
const help = "Use canihostthisgame find <game title> or canihostthisgame split <total cents> <payers> [USD|EUR]";
async function main() {
  if (!command || command === "--help") {
    console.log(help);
    return;
  }
  let url;
  if (command === "find") {
    const q = process.argv.slice(3).join(" ").trim();
    if (q.length < 2 || q.length > 64 || q.includes("://")) throw Error(help);
    url = new URL("https://canihostthisgame.com/api/v1/games");
    url.search = new URLSearchParams({ q });
  } else if (
    command === "split" &&
    process.argv.length <= 6 &&
    /^[1-9]\d*$/.test(first) &&
    +first <= 10000000 &&
    /^[1-9]\d*$/.test(second) &&
    +second <= 100 &&
    ["USD", "EUR"].includes(currency)
  ) {
    url = new URL("https://canihostthisgame.com/api/v1/split");
    url.search = new URLSearchParams({ cents: first, payers: second, currency });
  } else throw Error(help);
  const response = await fetch(url, { redirect: "error", signal: AbortSignal.timeout(10000) });
  if (!response.ok)
    throw Error(
      `HTTP ${response.status}. ${response.status === 429 ? `Retry after ${response.headers.get("retry-after")} seconds.` : help}`,
    );
  const body = await response.json();
  if (command === "find")
    console.log(body.results.map((g) => `${g.title} — ${g.url}`).join("\n") || "No matching game guides.");
  else console.log(body.split);
}
main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});

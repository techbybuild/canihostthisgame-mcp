import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import test from "node:test";

const run = (...args) =>
  spawnSync(
    process.execPath,
    [
      "--import",
      "data:text/javascript," +
        encodeURIComponent(
          'globalThis.fetch=async url=>{if(url.origin!=="https://canihostthisgame.com")throw Error("host");return Response.json({split:"$3.00 each",results:[{title:"Valheim",url:"https://canihostthisgame.com/games/valheim"}]})}',
        ),
      "bin/canihostthisgame.mjs",
      ...args,
    ],
    { encoding: "utf8" },
  );
test("public commands reject private URLs, invalid payer counts and export requests", () => {
  assert.match(run("find", "Valheim").stdout, /games\/valheim/);
  assert.match(run("split", "1200", "4").stdout, /3.00 each/);
  for (const args of [["find", "https://example.com/plan/a"], ["split", "100", "0"], ["export"]])
    assert.equal(run(...args).status, 1);
});

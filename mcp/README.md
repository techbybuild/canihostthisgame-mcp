# `@canihostthisgame/mcp`

Connect an assistant to [Can I Host This Game?](https://canihostthisgame.com) using the Model Context Protocol. Look up a multiplayer guide or divide a server bill exactly among friends.

Both tools are free and read-only. No API key or account is required.

## Connect over Streamable HTTP

Clients with remote MCP support can connect directly to `https://canihostthisgame.com/mcp`. For Claude Code, run the following command.

```sh
claude mcp add --transport http canihostthisgame https://canihostthisgame.com/mcp
```

## Connect over stdio

For clients that launch a local process, install Node.js 22 or later and add this entry to your MCP configuration. The bridge has zero runtime dependencies.

```json
{
  "mcpServers": {
    "canihostthisgame": {
      "command": "npx",
      "args": ["-y", "@canihostthisgame/mcp"]
    }
  }
}
```

Restart the client and check that both tools appear. Choose one connection method to avoid duplicate tools.

## Try it

| Tool | Ask your assistant | Arguments |
| --- | --- | --- |
| `find_game` | Find the Valheim hosting guide so I can check crossplay. | `{"q":"Valheim"}` |
| `split_cost` | Four of us share a $12.99 server. How much does each person pay? | `{"cents":1299,"payers":4,"currency":"USD"}` |

Search accepts 2–64 characters and returns up to five titles and public guide links. Open the guide before making claims about editions or platforms.

The bill example gives one share of $3.24 and three of $3.25. Supply 1–10,000,000 whole cents and 1–100 payers. Currency defaults to USD and also accepts EUR. The tool uses the supplied total without looking up prices or moving money.

## Privacy and limits

The stdio bridge forwards MCP messages to `https://canihostthisgame.com/mcp`. Never include credentials, player details or private invitation links. If a request returns HTTP 429, respect `Retry-After` before trying again.

[Developer guide](https://canihostthisgame.com/developers) · [Server card](https://canihostthisgame.com/.well-known/mcp/server-card.json) · [Terminal CLI](https://www.npmjs.com/package/@canihostthisgame/cli) · [Source and issues](https://github.com/techbybuild/canihostthisgame-mcp)

## License

MIT for the bridge and documentation. No game catalogue or price dataset is included.

# Can I Host This Game? · MCP server and CLI

[![MCP on npm](https://img.shields.io/npm/v/@canihostthisgame/mcp?label=MCP)](https://www.npmjs.com/package/@canihostthisgame/mcp)
[![CLI on npm](https://img.shields.io/npm/v/@canihostthisgame/cli?label=CLI)](https://www.npmjs.com/package/@canihostthisgame/cli)
[![License](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

Four friends want a Valheim server. Where can they check which platforms can play together? If the server costs $12.99, who pays the extra cents?

[Can I Host This Game?](https://canihostthisgame.com) gives you two read-only tools. Find a multiplayer hosting guide, then split a bill without losing a cent to rounding. Both tools are free and require no account or API key.

| Use it from | Start here |
| --- | --- |
| A terminal | [CLI commands and examples](cli/README.md) |
| An AI assistant | [Remote MCP or local stdio setup](mcp/README.md) |
| Your own application | [Interactive API guide](https://canihostthisgame.com/developers) · [OpenAPI](https://canihostthisgame.com/openapi.json) |

## Plan a game night

With Node.js 22 or later, run these commands without a global install.

```sh
npx -y @canihostthisgame/cli find Valheim
npx -y @canihostthisgame/cli split 1299 4 USD
```

```text
Valheim — https://canihostthisgame.com/games/valheim
1 × $3.24 + 3 × $3.25
```

Open the [Valheim guide](https://canihostthisgame.com/games/valheim) to check editions and hosting options. Enter the actual invoice total in cents. The example uses a hypothetical bill.

## Connect an assistant

Use Streamable HTTP at `https://canihostthisgame.com/mcp` or run the [stdio bridge](mcp/README.md). Both expose the same tools.

| Tool | Example input | Result |
| --- | --- | --- |
| `find_game` | `{"q":"Valheim"}` | Up to five matching titles and public guide links |
| `split_cost` | `{"cents":1299,"payers":4,"currency":"USD"}` | A breakdown that adds up to the exact total |

## Call the API directly

```sh
curl -fsS 'https://canihostthisgame.com/api/v1/games?q=Valheim'
curl -fsS 'https://canihostthisgame.com/api/v1/split?cents=1299&payers=4&currency=USD'
```

[Server card](https://canihostthisgame.com/.well-known/mcp/server-card.json) · [Usage limits](https://canihostthisgame.com/developers) · [Browse games](https://canihostthisgame.com/games)

## Privacy and license

The clients send requests to Can I Host This Game? over HTTPS. Use game titles and numbers only. Keep private plan links, player names and credentials out of requests. Neither tool can rent a server, collect payments or export the catalogue.

Both clients have zero runtime dependencies. The [MIT license](LICENSE) covers the client code and documentation. No datasets are bundled.

Maintained by [Tech by Build](https://techbybuild.com) in the Netherlands.

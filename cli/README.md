# `@canihostthisgame/cli`

Find multiplayer hosting guides and split a server bill from your terminal. The CLI uses the live [Can I Host This Game? API](https://canihostthisgame.com/developers).

- Node.js 22 or later, zero runtime dependencies
- Free, read-only access without an API key
- Plain text on stdout, errors on stderr

## Quickstart

```sh
npx -y @canihostthisgame/cli find Valheim
npx -y @canihostthisgame/cli split 1299 4 USD
```

```text
Valheim — https://canihostthisgame.com/games/valheim
1 × $3.24 + 3 × $3.25
```

For regular use, install the command globally.

```sh
npm install -g @canihostthisgame/cli
canihostthisgame --help
```

## Find a guide

```sh
canihostthisgame find "7 Days to Die"
```

Enter 2–64 characters. Search returns up to five matching titles and links. Open a guide to check crossplay, editions and hosting options for your group.

## Split a bill

```sh
canihostthisgame split 1999 6 EUR
```

The first argument is the **total in cents**, so 1999 means €19.99. The second is the number of people paying, even if your group has more players. Shares differ by at most one cent.

| Argument | Accepted values |
| --- | --- |
| Total | 1–10,000,000 whole cents |
| Payers | 1–100 |
| Currency | `USD` (default) or `EUR` |

Currency selects the display format. The command uses the amount you enter and performs no exchange or payment.

## Requests and limits

Commands send your query or bill details to `canihostthisgame.com`. Keep private links and personal information out of requests. If you see HTTP 429, wait for the indicated retry interval.

[Developer guide](https://canihostthisgame.com/developers) · [MCP for assistants](https://www.npmjs.com/package/@canihostthisgame/mcp) · [Source and issues](https://github.com/techbybuild/canihostthisgame-mcp)

## License

MIT for the client and documentation. No datasets are included.

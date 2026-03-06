# THScore Football API Skill

An AI agent skill for integrating the [THScore Football API](https://www.thscore.info/doc/docs.shtml).

## Skills Included

| Skill | Description |
|-------|-------------|
| **thscore-football-api** | Comprehensive development guide for the THScore Football API. Covers authentication, rate limiting, all endpoint types (Livescores, League Profiles, Stats, Odds, Live Animation), TypeScript types, caching strategies, and resilience patterns. |

## Installation

```bash
npx skills add <your-github-username>/thscore-api-skill
```

## Usage

Once installed, your AI agent will automatically apply these best practices when working on tasks that involve the THScore Football API.

## Structure

```
├── .claude-plugin/
│   ├── plugin.json
│   └── marketplace.json
├── skills/
│   └── thscore-football-api/
│       ├── SKILL.md        ← Main skill file
│       └── types.ts        ← TypeScript type definitions
└── README.md
```

## License

MIT

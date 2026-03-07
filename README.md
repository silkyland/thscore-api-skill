# Football API Skills

An AI agent skill collection for integrating football/soccer APIs.

## Skills Included

| Skill | Description |
|-------|-------------|
| **thscore-football-api** | Comprehensive development guide for the [THScore Football API](https://www.thscore.info/doc/docs.shtml). Covers authentication, rate limiting, all endpoint types (Livescores, League Profiles, Stats, Odds, Live Animation), TypeScript types, caching strategies, and resilience patterns. |
| **api-football-v3** | Comprehensive development guide for the [API-Football v3](https://www.api-football.com/documentation-v3) API. Covers all 38 endpoints (Timezone, Countries, Leagues, Teams, Venues, Standings, Fixtures, Events, Lineups, Statistics, Players, Coaches, Injuries, Predictions, Transfers, Trophies, Sidelined, Odds), along with Widgets (v3.1), TypeScript types, caching, and error handling. |

## Installation

```bash
npx skills add silkyland/football-api-skill
```

## Usage

Once installed, your AI agent will automatically apply these best practices when working on tasks that involve football API integrations.

## Structure

```
├── .claude-plugin/
│   ├── plugin.json
│   └── marketplace.json
├── skills/
│   ├── thscore-football-api/
│   │   ├── SKILL.md        ← THScore API skill
│   │   └── types.ts        ← TypeScript types
│   └── api-football-v3/
│       ├── SKILL.md        ← API-Football v3 skill
│       ├── endpoints.md    ← API-Football v3 endpoint docs
│       └── types.ts        ← TypeScript types
└── README.md
```

## License

MIT

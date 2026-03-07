# API-Football v3 – Endpoint Reference

Full parameter and response documentation for all 38 endpoints. This companion file complements the main SKILL.md overview.

---

## Reference Endpoints

### GET /timezone

List all available IANA timezones.

- **No parameters**
- **Response:** `string[]` — `["Africa/Abidjan", "Europe/London", "Asia/Bangkok", ...]`

```typescript
const { response } = await apiFetch<string[]>("timezone");
```

---

### GET /countries

List all available countries.

| Param | Required | Type | Description |
|-------|----------|------|-------------|
| `name` | No | string | Exact country name |
| `code` | No | string | ISO code (`GB`, `FR`) |
| `search` | No | string | Search (min 3 chars) |

```typescript
const { response } = await apiFetch<Country[]>("countries", { name: "england" });
// [{ name: "England", code: "GB", flag: "https://media.api-sports.io/flags/gb.svg" }]
```

---

### GET /leagues

Leagues and cups with their seasons and coverage details.

| Param | Required | Type | Description |
|-------|----------|------|-------------|
| `id` | No | int | League ID |
| `name` | No | string | League name |
| `country` | No | string | Country name |
| `code` | No | string | Country code |
| `season` | No | int | Year (YYYY) |
| `team` | No | int | Team ID |
| `type` | No | string | `league` or `cup` |
| `current` | No | bool | Season in progress |
| `search` | No | string | Search (min 3 chars) |
| `last` | No | int | Last N leagues added |

```typescript
const { response } = await apiFetch<LeagueEntry[]>("leagues", { id: 39, season: 2024 });
```

**Key:** `seasons[].coverage` tells you which data types are available (events, lineups, statistics, standings, players, predictions, odds).

---

### GET /leagues/seasons

List all available seasons.

- **No parameters**
- **Response:** `number[]` — `[2008, 2009, ..., 2024]`

---

## Team Endpoints

### GET /teams

Team information. **At least one parameter required.**

| Param | Required | Type | Description |
|-------|----------|------|-------------|
| `id` | Conditional | int | Team ID |
| `name` | Conditional | string | Team name |
| `league` | Conditional | int | League ID (requires `season`) |
| `season` | Conditional | int | Year (requires `league`) |
| `country` | Conditional | string | Country name |
| `code` | No | string | Tri-code (`MUN`, `BAR`) |
| `venue` | No | int | Venue ID |
| `search` | Conditional | string | Search (min 3 chars) |

```typescript
const { response } = await apiFetch<TeamEntry[]>("teams", { id: 33 });
// [{ team: { id: 33, name: "Manchester United", code: "MUN", ... }, venue: {...} }]
```

---

### GET /teams/statistics

Full season statistics for a team in a league.

| Param | Required | Type | Description |
|-------|----------|------|-------------|
| `league` | **Yes** | int | League ID |
| `season` | **Yes** | int | Year (YYYY) |
| `team` | **Yes** | int | Team ID |
| `date` | No | string | End date for stats (YYYY-MM-DD) |

```typescript
const { response } = await apiFetch<TeamStatistics>("teams/statistics", {
  league: 39, season: 2024, team: 33
});
```

**Key fields:** `form` (WDLWW), `fixtures` (total/home/away wins/draws/losses), `goals` (for/against per minute breakdown), `biggest` (streak, wins, losses), `clean_sheet`, `failed_to_score`, `penalty`, `lineups` (formations), `cards`.

---

### GET /teams/seasons

Seasons a team has data for.

| Param | Required | Type | Description |
|-------|----------|------|-------------|
| `team` | **Yes** | int | Team ID |

**Response:** `number[]`

---

### GET /teams/countries

Countries that have teams. No parameters. Returns `Country[]`.

---

## Venues

### GET /venues

Stadium information. **At least one parameter required.**

| Param | Required | Type | Description |
|-------|----------|------|-------------|
| `id` | Conditional | int | Venue ID |
| `name` | Conditional | string | Venue name |
| `city` | Conditional | string | City name |
| `country` | Conditional | string | Country name |
| `search` | Conditional | string | Search (min 3 chars) |

```typescript
const { response } = await apiFetch<Venue[]>("venues", { id: 556 });
// [{ id: 556, name: "Old Trafford", city: "Manchester", capacity: 76212, ... }]
```

---

## Standings

### GET /standings

League standings / tables.

| Param | Required | Type | Description |
|-------|----------|------|-------------|
| `league` | **Yes** | int | League ID |
| `season` | **Yes** | int | Year (YYYY) |
| `team` | No | int | Specific team position |

```typescript
const { response } = await apiFetch<StandingsEntry[]>("standings", { league: 39, season: 2024 });
// response[0].league.standings[0] → StandingRow[]
```

**Each row:** `rank`, `team`, `points`, `goalsDiff`, `group`, `form`, `status`, `description`, `all/home/away` (played/win/draw/lose/goals for & against).

---

## Fixture Endpoints

### GET /fixtures

Scheduled, live, or finished matches.

| Param | Required | Type | Description |
|-------|----------|------|-------------|
| `id` | No | int | Fixture ID |
| `ids` | No | string | Comma-separated IDs (max 20) |
| `live` | No | string | `all` or league IDs joined by `-` |
| `date` | No | string | Date (YYYY-MM-DD) |
| `league` | No | int | League ID (requires `season`) |
| `season` | No | int | Year (requires `league`) |
| `team` | No | int | Team ID |
| `last` | No | int | Last N fixtures for a team |
| `next` | No | int | Next N fixtures for a team |
| `from` | No | string | Start date (requires `to`) |
| `to` | No | string | End date (requires `from`) |
| `round` | No | string | Round name |
| `status` | No | string | Status code (`NS`, `1H`, `FT`, etc.) |
| `venue` | No | int | Venue ID |
| `timezone` | No | string | IANA timezone |

```typescript
// Live fixtures
const live = await apiFetch<Fixture[]>("fixtures", { live: "all" });

// By date
const today = await apiFetch<Fixture[]>("fixtures", { date: "2024-03-15", timezone: "Asia/Bangkok" });

// Single fixture (full detail)
const match = await apiFetch<Fixture[]>("fixtures", { id: 215662 });
```

---

### GET /fixtures/rounds

List all rounds for a league/season.

| Param | Required | Type | Description |
|-------|----------|------|-------------|
| `league` | **Yes** | int | League ID |
| `season` | **Yes** | int | Year (YYYY) |
| `current` | No | bool | Current round only |
| `dates` | No | bool | Include start/end dates |

**Response:** `string[]` — `["Regular Season - 1", "Regular Season - 2", ...]`

---

### GET /fixtures/headtohead

Past matches between two teams.

| Param | Required | Type | Description |
|-------|----------|------|-------------|
| `h2h` | **Yes** | string | Two team IDs: `33-34` |
| `date` | No | string | Date filter |
| `league` | No | int | League filter |
| `season` | No | int | Season filter |
| `last` | No | int | Last N matches |
| `from`/`to` | No | string | Date range |
| `status` | No | string | Status filter |
| `venue` | No | int | Venue filter |
| `timezone` | No | string | Timezone |

**Response:** `Fixture[]`

---

### GET /fixtures/statistics

Match statistics (shots, possession, corners, etc.).

| Param | Required | Type | Description |
|-------|----------|------|-------------|
| `fixture` | **Yes** | int | Fixture ID |
| `team` | No | int | Single team only |
| `type` | No | string | Specific stat type |
| `half` | No | int | `1` or `2` (half stats) |

```typescript
const { response } = await apiFetch<FixtureStatistics[]>("fixtures/statistics", { fixture: 215662 });
// [{ team: {...}, statistics: [{ type: "Shots on Goal", value: 5 }, ...] }]
```

**Available types:** `Shots on Goal`, `Shots off Goal`, `Total Shots`, `Blocked Shots`, `Shots insidebox`, `Shots outsidebox`, `Fouls`, `Corner Kicks`, `Offsides`, `Ball Possession`, `Yellow Cards`, `Red Cards`, `Goalkeeper Saves`, `Total passes`, `Passes accurate`, `Passes %`, `expected_goals`.

---

### GET /fixtures/events

Match events (goals, cards, substitutions, VAR).

| Param | Required | Type | Description |
|-------|----------|------|-------------|
| `fixture` | **Yes** | int | Fixture ID |
| `team` | No | int | Team ID |
| `player` | No | int | Player ID |
| `type` | No | string | `Goal`, `Card`, `subst`, `Var` |

```typescript
const { response } = await apiFetch<FixtureEvent[]>("fixtures/events", { fixture: 215662 });
// [{ time: { elapsed: 23 }, team: {...}, player: {...}, type: "Goal", detail: "Normal Goal" }]
```

**Event details:**
- Goal: `Normal Goal`, `Own Goal`, `Penalty`, `Missed Penalty`
- Card: `Yellow Card`, `Second Yellow card`, `Red Card`
- subst: `Substitution 1` – `Substitution 6`
- Var: `Goal cancelled`, `Penalty confirmed`, etc.

---

### GET /fixtures/lineups

Starting lineups, substitutes, and formations.

| Param | Required | Type | Description |
|-------|----------|------|-------------|
| `fixture` | **Yes** | int | Fixture ID |
| `team` | No | int | Team ID |
| `player` | No | int | Player ID |
| `type` | No | string | `startXI` or `substitutes` |

```typescript
const { response } = await apiFetch<FixtureLineup[]>("fixtures/lineups", { fixture: 215662 });
// [{ team: {...}, formation: "4-3-3", startXI: [...], substitutes: [...], coach: {...} }]
```

**Player fields:** `id`, `name`, `number`, `pos` (G/D/M/F), `grid` (pitch position, e.g. `"1:1"`).

---

### GET /fixtures/players

Detailed player statistics per fixture.

| Param | Required | Type | Description |
|-------|----------|------|-------------|
| `fixture` | **Yes** | int | Fixture ID |
| `team` | No | int | Team ID |

```typescript
const { response } = await apiFetch<FixturePlayersEntry[]>("fixtures/players", { fixture: 215662 });
```

**Per-player stats:** `games` (minutes, rating, captain), `shots`, `goals`, `passes`, `tackles`, `duels`, `dribbles`, `fouls`, `cards`, `penalty`.

---

## Injuries

### GET /injuries

Player injuries for a fixture, league, or team.

| Param | Required | Type | Description |
|-------|----------|------|-------------|
| `league` | Conditional | int | League ID |
| `season` | Conditional | int | Year (YYYY) |
| `fixture` | Conditional | int | Fixture ID |
| `team` | No | int | Team ID |
| `player` | No | int | Player ID |
| `date` | No | string | Date (YYYY-MM-DD) |
| `timezone` | No | string | IANA timezone |

```typescript
const { response } = await apiFetch<Injury[]>("injuries", { league: 39, season: 2024 });
```

---

## Predictions

### GET /predictions

Match predictions with win probabilities.

| Param | Required | Type | Description |
|-------|----------|------|-------------|
| `fixture` | **Yes** | int | Fixture ID |

```typescript
const { response } = await apiFetch<Prediction[]>("predictions", { fixture: 215662 });
// predictions.winner, predictions.percent (home/draw/away %), comparison, h2h
```

**Key fields:** `predictions.winner`, `predictions.percent`, `predictions.advice`, `comparison` (form/attack/defense/h2h/goals/total), `h2h` (recent head-to-head fixtures).

---

## Coaches

### GET /coachs

Coach profiles and career history. **At least one parameter required.**

| Param | Required | Type | Description |
|-------|----------|------|-------------|
| `id` | Conditional | int | Coach ID |
| `team` | Conditional | int | Team ID |
| `search` | Conditional | string | Search (min 3 chars) |

```typescript
const { response } = await apiFetch<Coach[]>("coachs", { id: 44 });
// [{ id: 44, name: "Pep Guardiola", career: [{ team: {...}, start: "2016-07-01", end: null }] }]
```

---

## Player Endpoints

### GET /players

Player statistics (paginated, 20 per page).

| Param | Required | Type | Description |
|-------|----------|------|-------------|
| `id` | Conditional | int | Player ID |
| `team` | Conditional | int | Team ID |
| `league` | Conditional | int | League ID |
| `season` | **Yes** | int | Year (YYYY) |
| `search` | Conditional | string | Search (min 4 chars) |
| `page` | No | int | Page number |

```typescript
const { response, paging } = await apiFetch<PlayerEntry[]>("players", { team: 33, season: 2024 });
// paging.current / paging.total for pagination
```

---

### GET /players/profiles

All available players (paginated).

| Param | Required | Type | Description |
|-------|----------|------|-------------|
| `player` | No | int | Player ID |
| `search` | No | string | Search (min 4 chars) |
| `page` | No | int | Page number |

---

### GET /players/seasons

Available seasons for player data.

| Param | Required | Type | Description |
|-------|----------|------|-------------|
| `player` | No | int | Player ID (seasons for this player) |

**Response:** `number[]`

---

### GET /players/squads

Current squad of a team. **At least one parameter required.**

| Param | Required | Type | Description |
|-------|----------|------|-------------|
| `team` | Conditional | int | Team ID |
| `player` | Conditional | int | Player ID |

```typescript
const { response } = await apiFetch<SquadEntry[]>("players/squads", { team: 33 });
// [{ team: {...}, players: [{ id: 1, name: "...", number: 7, position: "Attacker" }] }]
```

---

### GET /players/teams

Teams and seasons played during a player's career.

| Param | Required | Type | Description |
|-------|----------|------|-------------|
| `player` | **Yes** | int | Player ID |

---

### GET /players/topscorers

Top 20 scorers for a league/season.

| Param | Required | Type | Description |
|-------|----------|------|-------------|
| `league` | **Yes** | int | League ID |
| `season` | **Yes** | int | Year (YYYY) |

**Response:** `PlayerEntry[]` — same format as `/players`.

---

### GET /players/topassists

Top 20 assists. Same params as topscorers.

---

### GET /players/topyellowcards

Top 20 yellow cards. Same params as topscorers.

**Ranking criteria:** 1. Most yellows → 2. Most reds → 3. Most assists → 4. Fewest minutes.

---

### GET /players/topredcards

Top 20 red cards. Same params as topscorers.

---

## Transfers

### GET /transfers

Player transfer records. **At least one parameter required.**

| Param | Required | Type | Description |
|-------|----------|------|-------------|
| `player` | Conditional | int | Player ID |
| `team` | Conditional | int | Team ID |

```typescript
const { response } = await apiFetch<TransferEntry[]>("transfers", { player: 35845 });
// [{ player: {...}, transfers: [{ date: "2024-07-01", type: "€250M", teams: { in: {...}, out: {...} } }] }]
```

---

## Trophies

### GET /trophies

Trophies won by a player or coach. **At least one parameter required.**

| Param | Required | Type | Description |
|-------|----------|------|-------------|
| `player` | Conditional | int | Player ID |
| `coach` | Conditional | int | Coach ID |

```typescript
const { response } = await apiFetch<Trophy[]>("trophies", { player: 276 });
// [{ league: "UEFA Champions League", country: "World", season: "2008/2009", place: "Winner" }]
```

---

## Sidelined

### GET /sidelined

Injury/suspension history. **At least one parameter required.**

| Param | Required | Type | Description |
|-------|----------|------|-------------|
| `player` | Conditional | int | Player ID |
| `coach` | Conditional | int | Coach ID |

```typescript
const { response } = await apiFetch<SidelinedEntry[]>("sidelined", { player: 276 });
// [{ type: "Knee Injury", start: "2023-10-28", end: "2024-01-15" }]
```

---

## Odds (In-Play)

### GET /odds/live

Live / in-play betting odds.

| Param | Required | Type | Description |
|-------|----------|------|-------------|
| `fixture` | No | int | Fixture ID |
| `league` | No | int | League ID |
| `bet` | No | int | Bet type ID |

---

### GET /odds/live/bets

Available in-play bet types.

| Param | Required | Type | Description |
|-------|----------|------|-------------|
| `id` | No | int | Bet type ID |
| `search` | No | string | Search by name |

**Response:** `BetType[]`

---

## Odds (Pre-Match)

### GET /odds

Pre-match betting odds (paginated).

| Param | Required | Type | Description |
|-------|----------|------|-------------|
| `fixture` | Conditional | int | Fixture ID |
| `league` | Conditional | int | League ID |
| `season` | Conditional | int | Year (YYYY) |
| `date` | Conditional | string | Date (YYYY-MM-DD) |
| `timezone` | No | string | IANA timezone |
| `page` | No | int | Page number |
| `bookmaker` | No | int | Bookmaker ID |
| `bet` | No | int | Bet type ID |

> At least one of `fixture`, `league`, or `date` required.

```typescript
const { response } = await apiFetch<OddsEntry[]>("odds", { fixture: 215662 });
// [{ bookmakers: [{ name: "Bet365", bets: [{ name: "Match Winner", values: [...] }] }] }]
```

---

### GET /odds/mapping

Map fixtures to available odds (paginated).

| Param | Required | Type | Description |
|-------|----------|------|-------------|
| `page` | No | int | Page number |

---

### GET /odds/bookmakers

List available bookmakers.

| Param | Required | Type | Description |
|-------|----------|------|-------------|
| `id` | No | int | Bookmaker ID |
| `search` | No | string | Search by name |

```typescript
const { response } = await apiFetch<Bookmaker[]>("odds/bookmakers");
// [{ id: 6, name: "Bet365" }, { id: 8, name: "Betsson" }, ...]
```

---

### GET /odds/bets

List available pre-match bet types.

| Param | Required | Type | Description |
|-------|----------|------|-------------|
| `id` | No | int | Bet type ID |
| `search` | No | string | Search by name |

```typescript
const { response } = await apiFetch<BetType[]>("odds/bets");
// [{ id: 1, name: "Match Winner" }, { id: 2, name: "Home/Away" }, ...]
```

/**
 * types.ts
 * THScore Football API – Complete TypeScript Type Definitions
 *
 * ┌──────────────────────────────────────────────────────┐
 * │  Base URL:  http://www.thscore.info/<PATH>?api_key=  │
 * │  Asia CDN:  http://api2.thscore.info/<PATH>?api_key= │
 * └──────────────────────────────────────────────────────┘
 */

// ─────────────────────────────────────────────────────────
// COMMON PRIMITIVES
// ─────────────────────────────────────────────────────────

/** Unix timestamp in seconds (UTC) */
export type UnixTimestamp = number;

/** ISO 3166-1 alpha-2 country code, e.g. "TH", "GB", "DE" */
export type CountryCode = string;

/** Generic paginated/list API wrapper */
export interface ApiResponse<T> {
  /** 0 = success, non-zero = error */
  code: number;
  message: string;
  results: T;
}

// ─────────────────────────────────────────────────────────
// MATCH STATES
// GET /football_th/livescores.aspx → LiveMatch.state
// ─────────────────────────────────────────────────────────

export enum MatchState {
  NotStarted       = 0,
  FirstHalf        = 1,
  HalfTime         = 2,
  SecondHalf       = 3,
  ExtraTimeFirst   = 4,
  ExtraTimeHT      = 5,
  ExtraTimeSecond  = 6,
  PenaltyShootout  = 7,
  Finished         = -1,
  Postponed        = -11,
  Cancelled        = -12,
  TBD              = -13,
  Abandoned        = -14,
  Suspended        = -15,
  Delayed          = -16,
  Interrupted      = -17,
  ExtraTime        = -18,
  Walkover         = -19,
}

/** Human-readable label for each MatchState (for display in UI) */
export const MatchStateLabel: Record<MatchState, string> = {
  [MatchState.NotStarted]:       "Not Started",
  [MatchState.FirstHalf]:        "1st Half",
  [MatchState.HalfTime]:         "Half Time",
  [MatchState.SecondHalf]:       "2nd Half",
  [MatchState.ExtraTimeFirst]:   "Extra Time 1st",
  [MatchState.ExtraTimeHT]:      "Extra Time HT",
  [MatchState.ExtraTimeSecond]:  "Extra Time 2nd",
  [MatchState.PenaltyShootout]:  "Penalties",
  [MatchState.Finished]:         "FT",
  [MatchState.Postponed]:        "Postponed",
  [MatchState.Cancelled]:        "Cancelled",
  [MatchState.TBD]:              "TBD",
  [MatchState.Abandoned]:        "Abandoned",
  [MatchState.Suspended]:        "Suspended",
  [MatchState.Delayed]:          "Delayed",
  [MatchState.Interrupted]:      "Interrupted",
  [MatchState.ExtraTime]:        "Extra Time",
  [MatchState.Walkover]:         "Walkover",
};

/** States that indicate a match is currently live / in-play */
export const LIVE_STATES: MatchState[] = [
  MatchState.FirstHalf,
  MatchState.HalfTime,
  MatchState.SecondHalf,
  MatchState.ExtraTimeFirst,
  MatchState.ExtraTimeHT,
  MatchState.ExtraTimeSecond,
  MatchState.PenaltyShootout,
];

/** States where live animation is meaningful (may be broader than just "in-play") */
export const ANIMATION_STATES: MatchState[] = [...LIVE_STATES];

export function isLive(state: MatchState): boolean {
  return LIVE_STATES.includes(state);
}

export function isFinished(state: MatchState): boolean {
  return state === MatchState.Finished;
}

// ─────────────────────────────────────────────────────────
// COMMON API — League & Cup
// GET /football_th/league/basic.aspx
//   Hard limit: 1 hr/call | Recommended: 1 day/call
//   Plans: Stats, Live Data, Odds, Odds Pro, Betfair
// ─────────────────────────────────────────────────────────

export const LeagueType = {
  League:        1,
  Cup:           2,
  International: 3,
} as const;
export type LeagueTypeValue = typeof LeagueType[keyof typeof LeagueType];

export interface LeagueBasic {
  leagueId:       number;  // Primary key used across all endpoints
  leagueName:     string;  // Thai name
  leagueNameEn:   string;  // English name, e.g. "Premier League"
  countryId:      number;
  countryName:    string;  // Thai name
  countryNameEn:  string;  // ISO country name, e.g. "England"
  leagueLogo:     string;  // CDN URL to league badge
  countryLogo:    string;  // CDN URL to country flag
  type:           LeagueTypeValue; // 1=League, 2=Cup, 3=International
  curSeasonId:    number;  // Required for standings/top scorers requests
}

export type LeagueBasicResponse = ApiResponse<LeagueBasic[]>;

// GET /football_th/league.aspx
//   Hard limit: 30 min/call | Recommended: 1 day/call
//   Plans: Live Data only

export interface LeagueFull extends LeagueBasic {
  seasonId:       number;
  seasonName:     string;  // e.g. "2024-2025"
  startDate:      string;  // "YYYY-MM-DD"
  endDate:        string;  // "YYYY-MM-DD"
  primaryColor:   string;  // Hex, e.g. "#38003C"
  secondaryColor: string;  // Hex
  totalTeams:     number;
  officialSite:   string;  // Official league URL
}

export type LeagueFullResponse = ApiResponse<LeagueFull[]>;

// GET /football_th/league.aspx?cmd=rule

export interface LeagueRule {
  leagueId: number;
  seasonId: number;
  info:     string; // HTML or plain text description of league rules
}

export type LeagueRuleResponse = ApiResponse<LeagueRule[]>;

// ─────────────────────────────────────────────────────────
// LIVE DATA PLAN — Livescores for Today
// GET /football_th/livescores.aspx
//   Hard limit: 10 sec/call | Recommended: 1 min/call
//   Plans: Live Data
//   Date scope: GMT+0 00:00–23:59 of current day
// ─────────────────────────────────────────────────────────

export interface LiveMatch {
  matchId:         number;
  leagueId:        number;
  leagueName:      string;
  leagueNameEn:    string;
  homeTeamId:      number;
  homeTeamName:    string;
  homeTeamNameEn:  string;
  awayTeamId:      number;
  awayTeamName:    string;
  awayTeamNameEn:  string;
  homeScore:       number;
  awayScore:       number;
  homeHalfScore:   number;   // Score at half time
  awayHalfScore:   number;
  state:           MatchState;
  matchTime:       UnixTimestamp;  // UTC kickoff time
  elapsed:         number;         // Minutes elapsed (0 if not started)
  homeRed:         number;         // Red cards (home)
  awayRed:         number;
  homeYellow:      number;
  awayYellow:      number;
  homeCorner:      number;
  awayCorner:      number;
  round:           string;         // e.g. "Matchday 28"
  neutral:         boolean;        // Neutral venue
  hasAnimation:    boolean;        // true = live animation available for this match
  animationMatchId?: number;       // ID to use in animation URL (may differ from matchId)
}

export type LivescoresResponse = ApiResponse<LiveMatch[]>;

// ─────────────────────────────────────────────────────────
// LIVE DATA PLAN — Schedule & Results
// GET /football_th/schedule/results.aspx
//   Hard limit: 60 sec/call | Recommended: 6 hr/call
//   Parameters: date OR leagueId OR matchId (only one at a time)
// ─────────────────────────────────────────────────────────

export interface ScheduledMatch {
  matchId:         number;
  leagueId:        number;
  leagueName:      string;
  homeTeamId:      number;
  homeTeamName:    string;
  awayTeamId:      number;
  awayTeamName:    string;
  homeScore:       number | null;  // null for upcoming matches
  awayScore:       number | null;
  state:           MatchState;
  matchTime:       UnixTimestamp;
  round:           string;
}

export type ScheduleResponse = ApiResponse<ScheduledMatch[]>;

// ─────────────────────────────────────────────────────────
// LIVE DATA PLAN — Events & Stats (Match)
// GET /football_th/matchevent.aspx
//   doc: /doc/docs_id=15
// ─────────────────────────────────────────────────────────

export const EventType = {
  Goal:          1,
  OwnGoal:       2,
  YellowCard:    3,
  RedCard:       4,
  YellowRedCard: 5,  // Second yellow → red
  Substitution:  6,
  Penalty:       7,
  MissedPenalty: 8,
} as const;
export type EventTypeValue = typeof EventType[keyof typeof EventType];

export interface MatchEvent {
  matchId:            number;
  type:               EventTypeValue;
  minute:             number;
  addedTime:          number;   // Stoppage time (e.g. 90+3 → minute=90, addedTime=3)
  teamId:             number;   // Which team the event belongs to
  playerId:           number;
  playerName:         string;
  relatedPlayerId?:   number;   // For substitution: player who came off
  relatedPlayerName?: string;
}

export type MatchEventsResponse = ApiResponse<MatchEvent[]>;

// ─────────────────────────────────────────────────────────
// LIVE DATA PLAN — Lineups & Injury
// GET /football_th/matchlineup.aspx
//   doc: /doc/docs_id=17
// ─────────────────────────────────────────────────────────

export type FootballPosition = "GK" | "DF" | "MF" | "FW";

export interface Player {
  playerId:    number;
  playerName:  string;
  shirtNumber: number;
  position:    FootballPosition;
  isStarting:  boolean;
  isCaptain:   boolean;
  countryCode: CountryCode;
  isInjured?:  boolean;
  isSuspended?: boolean;
}

export interface MatchLineup {
  matchId:       number;
  homeTeamId:    number;
  awayTeamId:    number;
  homeLineup:    Player[];
  awayLineup:    Player[];
  homeSubs:      Player[];
  awaySubs:      Player[];
  homeFormation: string;   // e.g. "4-3-3"
  awayFormation: string;
  homeCoach:     string;
  awayCoach:     string;
}

export type LineupResponse = ApiResponse<MatchLineup>;

// ─────────────────────────────────────────────────────────
// LIVE DATA PLAN — Team & Player Profile
// GET /football_th/team.aspx
// GET /football_th/player.aspx
// ─────────────────────────────────────────────────────────

export interface Team {
  teamId:      number;
  teamName:    string;
  teamNameEn:  string;
  teamLogo:    string;   // CDN URL
  countryId:   number;
  countryName: string;
  countryCode: CountryCode;
  stadium:     string;
  capacity:    number;
  founded:     number;   // Year, e.g. 1878
  website:     string;
}

export type TeamResponse = ApiResponse<Team>;

export interface PlayerProfile {
  playerId:      number;
  playerName:    string;
  playerNameEn:  string;
  photo:         string;   // CDN URL
  nationality:   CountryCode;
  position:      FootballPosition;
  dateOfBirth:   string;   // "YYYY-MM-DD"
  height:        number;   // cm
  weight:        number;   // kg
  currentTeamId: number;
  currentTeam:   string;
  marketValue:   number;   // EUR
}

export type PlayerProfileResponse = ApiResponse<PlayerProfile>;

// ─────────────────────────────────────────────────────────
// STATS PLAN — League & Cup Standing
// GET /football_th/league/table.aspx
//   doc: /doc/docs_id=43 | Plans: Stats
//   Required params: leagueId + seasonId
// ─────────────────────────────────────────────────────────

export type FormResult = "W" | "D" | "L";

export interface StandingRow {
  rank:           number;
  teamId:         number;
  teamName:       string;
  teamLogo:       string;
  played:         number;
  won:            number;
  drawn:          number;
  lost:           number;
  goalsFor:       number;
  goalsAgainst:   number;
  goalDifference: number;
  points:         number;
  /** Last 5 results, most recent first */
  form:           FormResult[];
  winRate:        number;  // 0–100
  drawRate:       number;
  loseRate:       number;
}

export interface StandingsPayload {
  leagueId: number;
  seasonId: number;
  results:  StandingRow[];
}

export type StandingsResponse = ApiResponse<StandingRow[]>;

// ─────────────────────────────────────────────────────────
// STATS PLAN — Top Scorers
// GET /football_th/topscorer.aspx
//   doc: /doc/docs_id=39 | Plans: Stats
//   Required params: leagueId + seasonId
// ─────────────────────────────────────────────────────────

export interface TopScorer {
  rank:        number;
  playerId:    number;
  playerName:  string;
  playerPhoto: string;  // CDN URL
  teamId:      number;
  teamName:    string;
  goals:       number;
  fieldGoals:  number;   // Open-play goals (excludes penalties)
  penalties:   number;
  assists:     number;
  appearances: number;
}

export type TopScorersResponse = ApiResponse<TopScorer[]>;

// ─────────────────────────────────────────────────────────
// STATS PLAN — FIFA Ranking
// GET /football_th/fifaranking.aspx
//   doc: /doc/docs_id=47 | Plans: Stats
//   Covers: National teams (Men's + Women's)
// ─────────────────────────────────────────────────────────

export interface FifaRankingEntry {
  rank:          number;
  previousRank:  number;
  /** positive = went up, negative = went down, 0 = no change */
  rankChange:    number;
  teamId:        number;
  teamName:      string;
  teamLogo:      string;
  countryCode:   CountryCode;
  points:        number;
  previousPoints: number;
}

export type FifaRankingResponse = ApiResponse<FifaRankingEntry[]>;

// ─────────────────────────────────────────────────────────
// STATS PLAN — Match Analysis (Head-to-Head)
// GET /football_th/matchanalysis.aspx
//   doc: /doc/docs_id=109 | Plans: Stats
// ─────────────────────────────────────────────────────────

export interface H2HRecord {
  homeWins:  number;
  draws:     number;
  awayWins:  number;
  homeGoals: number;
  awayGoals: number;
}

export interface MatchAnalysis {
  matchId:    number;
  h2h:        H2HRecord;
  lastMatches: ScheduledMatch[];  // Recent form for both teams
  oddsResult: OddsResult;
}

// ─────────────────────────────────────────────────────────
// ODDS PLAN — Asian Handicap / European / 1×2
// GET /football_th/odds.aspx
//   doc: /doc/docs_id=24 (18 bookmakers)
//   doc: /doc/docs_id=44 (200+ European bookmakers)
// ─────────────────────────────────────────────────────────

export interface AsianHandicapOdds {
  matchId:      number;
  bookmaker:    string;
  bookmarkerId: number;
  homeOdds:     number;   // Odds for home team covering the spread
  handicap:     number;   // Negative = home favoured, e.g. -0.5
  awayOdds:     number;
  updatedAt:    UnixTimestamp;
}

export interface EuropeanOdds {
  matchId:      number;
  bookmaker:    string;
  bookmarkerId: number;
  home:         number;  // 1 (Home win)
  draw:         number;  // X (Draw)
  away:         number;  // 2 (Away win)
  updatedAt:    UnixTimestamp;
}

export interface OddsResult {
  matchId:     number;
  homeWinPct:  number;   // Historical win % when home team was favourite
  drawPct:     number;
  awayWinPct:  number;
}

// ─────────────────────────────────────────────────────────
// LIVE ANIMATION PLAN
// Embed URL: https://www.isportslive8.com/football/detail.html?matchId=...&accessKey=...
//   doc: /doc/docs_id=242
//   Access: iFrame (PC/H5) or WebView (APP)
//   Domain whitelist required for iFrame usage
// ─────────────────────────────────────────────────────────

export interface AnimationEmbedParams {
  /** Match ID as returned in LiveMatch.animationMatchId (preferred) or LiveMatch.matchId */
  matchId:   number;
  /** Animation-specific Access Key from Console Panel → Animation */
  accessKey: string;
  /** Display language: "en" | "th" | "vi" | "ms" */
  lang?: "en" | "th" | "vi" | "ms";
}

/**
 * Build the live animation embed URL.
 * Use inside an <iframe> (PC/H5) or WebView (APP).
 *
 * IMPORTANT: Only call this when `LiveMatch.hasAnimation === true`
 * AND `isLive(match.state) === true`.
 */
export function buildAnimationUrl(params: AnimationEmbedParams): string {
  const base = "https://www.isportslive8.com/football/detail.html";
  const query = new URLSearchParams({
    matchId:   String(params.matchId),
    accessKey: params.accessKey,
    ...(params.lang ? { lang: params.lang } : {}),
  });
  return `${base}?${query.toString()}`;
}

/**
 * Determine whether live animation should be displayed for a match.
 *
 * Rules:
 * 1. The match must be in a live state (FirstHalf, SecondHalf, etc.)
 * 2. The THScore API must confirm animation is available: `hasAnimation === true`
 * 3. User must have a valid animation Access Key configured
 */
export function isAnimationAvailable(match: LiveMatch): boolean {
  return isLive(match.state) && match.hasAnimation === true;
}

CREATE TABLE IF NOT EXISTS receipts (life TEXT PRIMARY KEY, payload TEXT);
CREATE TABLE IF NOT EXISTS totals (badge TEXT PRIMARY KEY, hits INTEGER NOT NULL);
CREATE TRIGGER IF NOT EXISTS count_once AFTER INSERT ON receipts
BEGIN
 INSERT INTO totals(badge,hits) VALUES ('_total',1) ON CONFLICT(badge) DO UPDATE SET hits=hits+1;
 INSERT INTO totals(badge,hits) SELECT value,1 FROM json_each(NEW.payload) WHERE 1 ON CONFLICT(badge) DO UPDATE SET hits=hits+1;
 UPDATE receipts SET payload=NULL WHERE life=NEW.life;
END;

-- v1.0.2. Independent of the existing per-life totals.
CREATE TABLE IF NOT EXISTS browser_players (id TEXT PRIMARY KEY);
CREATE TABLE IF NOT EXISTS browser_unlocks (
 player TEXT NOT NULL, badge TEXT NOT NULL, PRIMARY KEY(player,badge)
);
CREATE TABLE IF NOT EXISTS browser_totals (badge TEXT PRIMARY KEY, hits INTEGER NOT NULL);
CREATE TRIGGER IF NOT EXISTS browser_count_once AFTER INSERT ON browser_players
BEGIN
 INSERT INTO browser_totals(badge,hits) VALUES ('_total',1) ON CONFLICT(badge) DO UPDATE SET hits=hits+1;
END;
CREATE TRIGGER IF NOT EXISTS browser_badge_once AFTER INSERT ON browser_unlocks
BEGIN
 INSERT INTO browser_totals(badge,hits) VALUES (NEW.badge,1) ON CONFLICT(badge) DO UPDATE SET hits=hits+1;
END;

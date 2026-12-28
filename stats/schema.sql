CREATE TABLE IF NOT EXISTS receipts (life TEXT PRIMARY KEY, payload TEXT);
CREATE TABLE IF NOT EXISTS totals (badge TEXT PRIMARY KEY, hits INTEGER NOT NULL);
CREATE TRIGGER IF NOT EXISTS count_once AFTER INSERT ON receipts
BEGIN
 INSERT INTO totals(badge,hits) VALUES ('_total',1) ON CONFLICT(badge) DO UPDATE SET hits=hits+1;
 INSERT INTO totals(badge,hits) SELECT value,1 FROM json_each(NEW.payload) WHERE 1 ON CONFLICT(badge) DO UPDATE SET hits=hits+1;
 UPDATE receipts SET payload=NULL WHERE life=NEW.life;
END;

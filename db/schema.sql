CREATE TABLE IF NOT EXISTS cuycard_book_settings (
  user_id text PRIMARY KEY,
  email_notifications boolean NOT NULL DEFAULT false
);

CREATE TABLE IF NOT EXISTS cuycard_discoveries (
  user_id text NOT NULL,
  friend_id text NOT NULL,
  discovered_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, friend_id)
);

CREATE TABLE IF NOT EXISTS cuycard_notifications (
  user_id text NOT NULL,
  event_key text NOT NULL,
  state text NOT NULL CHECK (state IN ('pending', 'sent', 'skipped')),
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, event_key)
);

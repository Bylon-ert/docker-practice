-- Выполнится автоматически при первом старте postgres (когда том с данными пуст)
CREATE TABLE IF NOT EXISTS items (
    id   SERIAL PRIMARY KEY,
    name TEXT NOT NULL
);

INSERT INTO items (name) VALUES ('first item'), ('second item');
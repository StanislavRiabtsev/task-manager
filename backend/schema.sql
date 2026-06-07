-- ============================================================
--  Task Manager – Schemat bazy danych MySQL
--  Plik: schema.sql
-- ============================================================

-- Utwórz bazę danych (jeśli nie istnieje)
CREATE DATABASE IF NOT EXISTS task_manager
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE task_manager;

-- ──────────────────────────────────────────────
-- Tabela: tasks
-- ──────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS tasks (
  id          INT            AUTO_INCREMENT PRIMARY KEY,
  title       VARCHAR(255)   NOT NULL,
  description TEXT           DEFAULT NULL,
  status      TINYINT(1)     NOT NULL DEFAULT 0 COMMENT '0 = aktywne, 1 = ukończone',
  created_at  DATETIME       NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at  DATETIME       NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

  INDEX idx_status     (status),
  INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ──────────────────────────────────────────────
-- Przykładowe dane (seed)
-- ──────────────────────────────────────────────

INSERT INTO tasks (title, description, status) VALUES
  ('Skonfigurować środowisko deweloperskie',  'Zainstalować Node.js, MySQL, VS Code i wymagane rozszerzenia.', 1),
  ('Zaprojektować schemat bazy danych',        'Stworzyć tabele tasks i zdefiniować relacje.',                   1),
  ('Zaimplementować REST API',                 'Endpointy CRUD dla zasobów tasks z walidacją.',                  0),
  ('Zbudować interfejs React',                 'Strony: Dashboard, Tworzenie, Edycja, 404.',                     0),
  ('Dodać dark mode do frontendu',             'Paletę kolorów zgodną ze specyfikacją UI/UX.',                   0),
  ('Napisać testy jednostkowe',                'Pokrycie kontrolerów i modeli.',                                 0),
  ('Wdrożyć aplikację na serwer',              'Docker + docker-compose lub VPS z PM2.',                         0);

-- ──────────────────────────────────────────────
-- Widok (opcjonalny): statystyki
-- ──────────────────────────────────────────────

CREATE OR REPLACE VIEW v_task_stats AS
SELECT
  COUNT(*)                   AS total,
  SUM(status = 0)            AS active,
  SUM(status = 1)            AS completed,
  ROUND(AVG(status) * 100)   AS completion_percent
FROM tasks;

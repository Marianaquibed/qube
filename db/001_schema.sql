CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('gestor','conductor','cliente') NOT NULL,
  active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS transports (
  id INT AUTO_INCREMENT PRIMARY KEY,
  type ENUM('trailer','rigido') NOT NULL,
  origin VARCHAR(255) NOT NULL,
  destination VARCHAR(255) NOT NULL,
  cargo_details TEXT NOT NULL,
  instructions TEXT,
  scheduled_at DATETIME NOT NULL,
  status ENUM('asignado','en_carga','en_transito','en_descarga','entregado')
    NOT NULL DEFAULT 'asignado',
  instructions_version INT NOT NULL DEFAULT 1,
  manager_id INT NOT NULL,
  driver_id INT NOT NULL,
  client_id INT NOT NULL,
  INDEX idx_transports_status (status),
  FOREIGN KEY (manager_id) REFERENCES users(id) ON DELETE RESTRICT,
  FOREIGN KEY (driver_id) REFERENCES users(id) ON DELETE RESTRICT,
  FOREIGN KEY (client_id) REFERENCES users(id) ON DELETE RESTRICT
);

CREATE TABLE IF NOT EXISTS stops (
  id INT AUTO_INCREMENT PRIMARY KEY,
  transport_id INT NOT NULL,
  seq SMALLINT NOT NULL,
  address VARCHAR(255) NOT NULL,
  lat DECIMAL(9,6) NOT NULL,
  lng DECIMAL(9,6) NOT NULL,
  status ENUM('pendiente','completada') NOT NULL DEFAULT 'pendiente',
  UNIQUE (transport_id, seq),
  FOREIGN KEY (transport_id) REFERENCES transports(id) ON DELETE RESTRICT
);

CREATE TABLE IF NOT EXISTS status_events (
  id INT AUTO_INCREMENT PRIMARY KEY,
  transport_id INT NOT NULL,
  stop_id INT,
  type ENUM('llegada','inicio_carga','fin_carga','salida',
    'inicio_descarga','fin_descarga','retraso','incidencia') NOT NULL,
  client_uuid CHAR(36) NOT NULL UNIQUE,
  occurred_at DATETIME NOT NULL,
  received_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  note VARCHAR(500),
  FOREIGN KEY (transport_id) REFERENCES transports(id) ON DELETE RESTRICT,
  FOREIGN KEY (stop_id) REFERENCES stops(id) ON DELETE RESTRICT
);

CREATE TABLE IF NOT EXISTS messages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  transport_id INT NOT NULL,
  sender_id INT NOT NULL,
  kind ENUM('chat','indicacion') NOT NULL,
  content VARCHAR(1000) NOT NULL,
  client_uuid CHAR(36) NOT NULL UNIQUE,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (transport_id) REFERENCES transports(id) ON DELETE RESTRICT,
  FOREIGN KEY (sender_id) REFERENCES users(id) ON DELETE RESTRICT
);

CREATE TABLE IF NOT EXISTS work_shifts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  driver_id INT NOT NULL,
  started_at DATETIME NOT NULL,
  ended_at DATETIME,
  location_consent BOOLEAN NOT NULL,
  last_lat DECIMAL(9,6),
  last_lng DECIMAL(9,6),
  last_position_at DATETIME,
  FOREIGN KEY (driver_id) REFERENCES users(id) ON DELETE RESTRICT
);

CREATE TABLE IF NOT EXISTS expenses (
  id INT AUTO_INCREMENT PRIMARY KEY,
  driver_id INT NOT NULL,
  shift_id INT NOT NULL,
  concept VARCHAR(150) NOT NULL,
  amount DECIMAL(8,2) NOT NULL,
  spent_at DATETIME NOT NULL,
  FOREIGN KEY (driver_id) REFERENCES users(id) ON DELETE RESTRICT,
  FOREIGN KEY (shift_id) REFERENCES work_shifts(id) ON DELETE RESTRICT
);

CREATE TABLE IF NOT EXISTS sessions (
  session_id VARCHAR(128) COLLATE utf8mb4_bin PRIMARY KEY,
  expires INT UNSIGNED NOT NULL,
  data MEDIUMTEXT COLLATE utf8mb4_bin
);
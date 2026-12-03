CREATE DATABASE IF NOT EXISTS neighbordo CHARACTER SET utf8mb4 COLLATE utf8mb4_hungarian_ci;
USE neighbordo;
DROP TABLE IF EXISTS Reviews, Applications, Jobs, Users;

CREATE TABLE Users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nev VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  jelszo_hash VARCHAR(255) NOT NULL,
  telefonszam VARCHAR(30),
  helyszin VARCHAR(150),
  szerepkor ENUM('megbizo','diak') NOT NULL,
  egyenleg INT NOT NULL DEFAULT 0,
  regisztracio_datuma DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE Jobs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  megbizo_id INT NOT NULL,
  cim VARCHAR(150) NOT NULL,
  leiras TEXT,
  kategoria VARCHAR(50) NOT NULL,
  dijazas INT NOT NULL CHECK (dijazas >= 0),
  statusz ENUM('Nyitott','Elvállalt','Teljesített','Lezárt') NOT NULL DEFAULT 'Nyitott',
  hatarido DATE,
  helyszin VARCHAR(150),
  letrehozva DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (megbizo_id) REFERENCES Users(id) ON DELETE CASCADE
);

CREATE TABLE Applications (
  id INT AUTO_INCREMENT PRIMARY KEY,
  job_id INT NOT NULL,
  diak_id INT NOT NULL,
  statusz ENUM('Függőben','Elfogadva','Elutasítva') NOT NULL DEFAULT 'Függőben',
  jelentkezes_datuma DATETIME DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY egy_jelentkezes (job_id, diak_id),
  FOREIGN KEY (job_id) REFERENCES Jobs(id) ON DELETE CASCADE,
  FOREIGN KEY (diak_id) REFERENCES Users(id) ON DELETE CASCADE
);

CREATE TABLE Reviews (
  id INT AUTO_INCREMENT PRIMARY KEY,
  job_id INT NOT NULL,
  kuldo_id INT NOT NULL,
  fogado_id INT NOT NULL,
  pontszam TINYINT NOT NULL CHECK (pontszam BETWEEN 1 AND 5),
  szoveg VARCHAR(500),
  letrehozva DATETIME DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY egy_ertekeles (job_id, kuldo_id),
  FOREIGN KEY (job_id) REFERENCES Jobs(id) ON DELETE CASCADE,
  FOREIGN KEY (kuldo_id) REFERENCES Users(id) ON DELETE CASCADE,
  FOREIGN KEY (fogado_id) REFERENCES Users(id) ON DELETE CASCADE
);

INSERT INTO Users (nev,email,jelszo_hash,telefonszam,helyszin,szerepkor) VALUES
('Mária néni','maria@example.com','seed','+36301234567','Hódmezővásárhely','megbizo'),
('Péter','peter@example.com','seed','+36307654321','Hódmezővásárhely','diak'),
('Anna','anna@example.com','seed',NULL,'Szeged','diak');
INSERT INTO Jobs (megbizo_id,cim,leiras,kategoria,dijazas,hatarido,helyszin) VALUES
(1,'Fűnyírás a kertben','Kb. 200 m² kert, kasza van.','Fűnyírás',6000,'2026-12-20','Hódmezővásárhely, Kossuth u. 5.'),
(1,'Heti bevásárlás','Lista alapján, a közeli boltból.','Bevásárlás',3000,'2026-12-10','Hódmezővásárhely, Kossuth u. 5.');
INSERT INTO Applications (job_id,diak_id) VALUES (1,2);

-- Bazani va jadvallarni yaratish
CREATE DATABASE IF NOT EXISTS katalog_db CHARACTER SET utf8mb4;
USE katalog_db;

-- Qayta ishga tushirish mumkin bo'lishi uchun eski jadvallarni o'chiramiz.
-- Avval mahsulotlar o'chiriladi, chunki u kategoriyalarga bog'langan.
DROP TABLE IF EXISTS mahsulotlar;
DROP TABLE IF EXISTS kategoriyalar;

CREATE TABLE kategoriyalar (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nomi VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE mahsulotlar (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nomi VARCHAR(150) NOT NULL,
  narx DECIMAL(12,2) NOT NULL,
  mavjud BOOLEAN DEFAULT TRUE,
  kategoriya_id INT NOT NULL,
  yaratilgan DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (kategoriya_id) REFERENCES kategoriyalar(id)
);

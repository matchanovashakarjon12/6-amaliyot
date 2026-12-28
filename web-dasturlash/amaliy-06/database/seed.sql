-- Boshlang'ich ma'lumotlar (avval schema.sql ishga tushiriladi)
SET NAMES utf8mb4;
USE katalog_db;

INSERT INTO kategoriyalar (id, nomi) VALUES
(1, 'Elektronika'),
(2, 'Aksessuar'),
(3, 'Uy-ro''zg''or'),
(4, 'Kitoblar'),
(5, 'Sport');

INSERT INTO mahsulotlar (nomi, narx, mavjud, kategoriya_id) VALUES
('Simsiz quloqchin', 250000, TRUE, 1),
('Mexanik klaviatura', 420000, TRUE, 2),
('Termos idish 1L', 135000, TRUE, 3),
('Smart soat', 680000, TRUE, 1),
('Portativ kolonka', 310000, FALSE, 1),
('Power bank 20000 mAh', 220000, TRUE, 1),
('Simsiz sichqoncha', 95000, TRUE, 2),
('Noutbuk sumkasi', 180000, TRUE, 2),
('USB fleshka 64GB', 70000, TRUE, 2),
('Elektr choynak', 190000, TRUE, 3),
('Oshxona tarozisi', 85000, FALSE, 3),
('Stol chirog''i', 120000, TRUE, 3),
('JavaScript asoslari', 90000, TRUE, 4),
('SQL qo''llanmasi', 75000, TRUE, 4),
('Futbol to''pi', 160000, TRUE, 5),
('Yoga gilamchasi', 110000, TRUE, 5);

SET NAMES utf8mb4;
USE katalog_db;

-- 1) WHERE + ORDER BY + LIMIT: 100 000 so'mdan qimmat eng arzon 5 ta mahsulot
SELECT nomi, narx FROM mahsulotlar
WHERE narx > 100000
ORDER BY narx ASC
LIMIT 5;

-- 2) LIKE: nomida "simsiz" so'zi bor mahsulotlar
SELECT id, nomi, narx FROM mahsulotlar
WHERE nomi LIKE '%simsiz%';

-- 3) COUNT + GROUP BY: har bir kategoriyadagi mahsulotlar soni
SELECT kategoriya_id, COUNT(*) AS soni FROM mahsulotlar
GROUP BY kategoriya_id;

-- 4) AVG, MAX, MIN: har bir kategoriyaning o'rtacha, eng katta va eng kichik narxi
SELECT kategoriya_id, AVG(narx) AS ortacha, MAX(narx) AS eng_qimmat, MIN(narx) AS eng_arzon
FROM mahsulotlar
GROUP BY kategoriya_id;

-- 5) SUM: sotuvda bor mahsulotlar narxlarining yig'indisi
SELECT SUM(narx) AS jami FROM mahsulotlar
WHERE mavjud = TRUE;

-- 6) INNER JOIN: mahsulotlar va ularning kategoriya nomi
SELECT m.nomi, m.narx, k.nomi AS kategoriya
FROM mahsulotlar m
INNER JOIN kategoriyalar k ON m.kategoriya_id = k.id;

-- 7) LEFT JOIN: barcha kategoriyalar va mahsulot soni (bo'sh kategoriya ham chiqadi)
SELECT k.nomi, COUNT(m.id) AS soni
FROM kategoriyalar k
LEFT JOIN mahsulotlar m ON m.kategoriya_id = k.id
GROUP BY k.id, k.nomi;

-- 8) WHERE + ORDER BY + LIMIT: sotuvda bor eng qimmat 3 ta mahsulot
SELECT nomi, narx FROM mahsulotlar
WHERE mavjud = TRUE
ORDER BY narx DESC
LIMIT 3;

-- 9) UPDATE: 1-raqamli mahsulot narxini o'zgartirish
UPDATE mahsulotlar SET narx = 270000 WHERE id = 1;

-- 10) DELETE: 16-raqamli mahsulotni o'chirish
DELETE FROM mahsulotlar WHERE id = 16;

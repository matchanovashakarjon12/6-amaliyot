# 6-amaliy ish: MySQL, server integratsiyasi va saytni internetga chiqarish

**Jonli havola:** https://FOYDALANUVCHI.github.io/web-dasturlash/

**Talaba:** Madiyorova Gulibonu · **Guruh:** 941-24

## Jadvallar

`kategoriyalar` (1) ──< (N) `mahsulotlar`

| Jadval | Ustunlar |
|---|---|
| kategoriyalar | id (PK), nomi |
| mahsulotlar | id (PK), nomi, narx, mavjud, kategoriya_id (FK → kategoriyalar.id), yaratilgan |

## Ishga tushirish
1. XAMPP'da **MySQL** ni yoqing (phpMyAdmin uchun Apache ham kerak).
2. phpMyAdmin → Import: avval `database/schema.sql`, keyin `database/seed.sql`.
3. `backend/.env.example` dan nusxa olib `backend/.env` yarating (XAMPP'da parol odatda bo'sh).
4. Serverni yoqing:
   ```bash
   cd backend
   npm install
   node server.js
   ```
5. `frontend/index.html` ni brauzerda oching.

Jonli saytda backend yo'q, shuning uchun katalog faqat o'z kompyuterida ishlaydi.

## Endpointlar

| Metod | Manzil | Vazifasi |
|---|---|---|
| GET | /api/mahsulotlar?q=matn | Ro'yxat va qidiruv |
| GET | /api/mahsulotlar/:id | Bitta mahsulot |
| POST | /api/mahsulotlar | Qo'shish |
| PUT | /api/mahsulotlar/:id | Tahrirlash |
| DELETE | /api/mahsulotlar/:id | O'chirish |

const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

function tekshir(body) {
  const { nomi, kategoriya, narx } = body || {};
  const xatolar = [];

  if (typeof nomi !== "string" || nomi.trim().length < 2) {
    xatolar.push("nomi kamida 2 ta harfdan iborat bo'lishi kerak");
  }
  if (typeof kategoriya !== "string" || kategoriya.trim().length < 2) {
    xatolar.push("kategoriya majburiy");
  }
  const sonNarx = Number(narx);
  if (!Number.isFinite(sonNarx) || sonNarx <= 0) {
    xatolar.push("narx musbat son bo'lishi kerak");
  }

  return xatolar;
}

// Mahsulotni kategoriya nomi bilan birga olish uchun umumiy so'rov
const SELECT_MAHSULOT = `
  SELECT m.id, m.nomi, m.narx, k.nomi AS kategoriya
  FROM mahsulotlar m
  LEFT JOIN kategoriyalar k ON m.kategoriya_id = k.id`;

// Bitta mahsulotni id bo'yicha topadi (topilmasa undefined)
async function topId(id) {
  const [rows] = await db.query(SELECT_MAHSULOT + " WHERE m.id = ?", [id]);
  return rows[0];
}

// Kategoriya id sini qaytaradi, bunday kategoriya bo'lmasa yaratadi
async function kategoriyaId(nomi) {
  const [rows] = await db.query("SELECT id FROM kategoriyalar WHERE nomi = ?", [nomi]);
  if (rows.length > 0) {
    return rows[0].id;
  }
  const [natija] = await db.query("INSERT INTO kategoriyalar (nomi) VALUES (?)", [nomi]);
  return natija.insertId;
}

// Texnik xato faqat konsolga, foydalanuvchiga umumiy xabar
function serverXatosi(res, e) {
  console.error(e);
  res.status(500).json({ xato: "Server xatosi" });
}

// GET /api/mahsulotlar?q=matn
app.get("/api/mahsulotlar", async (req, res) => {
  try {
    const q = `%${(req.query.q || "").trim()}%`;
    const [rows] = await db.query(
      SELECT_MAHSULOT + " WHERE m.nomi LIKE ? OR k.nomi LIKE ? ORDER BY m.id",
      [q, q]
    );
    res.status(200).json(rows);
  } catch (e) {
    serverXatosi(res, e);
  }
});

// GET /api/mahsulotlar/:id
app.get("/api/mahsulotlar/:id", async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    return res.status(400).json({ xato: "ID noto'g'ri formatda" });
  }

  try {
    const topilgan = await topId(id);
    if (!topilgan) {
      return res.status(404).json({ xato: "Mahsulot topilmadi" });
    }
    res.status(200).json(topilgan);
  } catch (e) {
    serverXatosi(res, e);
  }
});

// POST /api/mahsulotlar
app.post("/api/mahsulotlar", async (req, res) => {
  const xatolar = tekshir(req.body);
  if (xatolar.length > 0) {
    return res.status(400).json({ xato: xatolar.join("; ") });
  }

  try {
    const katId = await kategoriyaId(req.body.kategoriya.trim());
    const [natija] = await db.query(
      "INSERT INTO mahsulotlar (nomi, narx, kategoriya_id) VALUES (?, ?, ?)",
      [req.body.nomi.trim(), Number(req.body.narx), katId]
    );
    res.status(201).json(await topId(natija.insertId));
  } catch (e) {
    serverXatosi(res, e);
  }
});

// PUT /api/mahsulotlar/:id
app.put("/api/mahsulotlar/:id", async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    return res.status(400).json({ xato: "ID noto'g'ri formatda" });
  }

  try {
    if (!(await topId(id))) {
      return res.status(404).json({ xato: "Mahsulot topilmadi" });
    }

    const xatolar = tekshir(req.body);
    if (xatolar.length > 0) {
      return res.status(400).json({ xato: xatolar.join("; ") });
    }

    const katId = await kategoriyaId(req.body.kategoriya.trim());
    await db.query(
      "UPDATE mahsulotlar SET nomi = ?, narx = ?, kategoriya_id = ? WHERE id = ?",
      [req.body.nomi.trim(), Number(req.body.narx), katId, id]
    );
    res.status(200).json(await topId(id));
  } catch (e) {
    serverXatosi(res, e);
  }
});

// DELETE /api/mahsulotlar/:id
app.delete("/api/mahsulotlar/:id", async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    return res.status(400).json({ xato: "ID noto'g'ri formatda" });
  }

  try {
    const element = await topId(id);
    if (!element) {
      return res.status(404).json({ xato: "Mahsulot topilmadi" });
    }
    await db.query("DELETE FROM mahsulotlar WHERE id = ?", [id]);
    res.status(200).json({ xabar: "O'chirildi", element });
  } catch (e) {
    serverXatosi(res, e);
  }
});

app.listen(PORT, () => {
  console.log(`Server ishga tushdi: http://localhost:${PORT}`);
});

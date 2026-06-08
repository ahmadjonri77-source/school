import express from "express";
import cors from "cors";
import swaggerUi from "swagger-ui-express";
import { db } from "./db.js";
import { swaggerSpec } from "./swagger.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());            // Frontend (Vite) bilan ulanishga ruxsat
app.use(express.json());    // JSON body o'qish

// Swagger UI — http://localhost:3000/api-docs
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Sog'liqni tekshirish
app.get("/", (req, res) => {
  res.json({ message: "Oqituvchilar API ishlayapti", docs: "/api-docs" });
});

// READ — barcha o'qituvchilar
app.get("/api/oqituvchilar", (req, res) => {
  const rows = db
    .prepare("SELECT * FROM oqituvchilar ORDER BY id DESC")
    .all();
  res.json(rows);
});

// READ — bitta o'qituvchi (id bo'yicha)
app.get("/api/oqituvchilar/:id", (req, res) => {
  const row = db
    .prepare("SELECT * FROM oqituvchilar WHERE id = ?")
    .get(req.params.id);
  if (!row) {
    return res.status(404).json({ error: "O'qituvchi topilmadi" });
  }
  res.json(row);
});

// CREATE — yangi o'qituvchi qo'shish
app.post("/api/oqituvchilar", (req, res) => {
  const { ism, familiya, fan } = req.body;

  if (!ism || !familiya) {
    return res
      .status(400)
      .json({ error: "ism va familiya majburiy maydonlar" });
  }

  const result = db
    .prepare(
      "INSERT INTO oqituvchilar (ism, familiya, fan) VALUES (?, ?, ?)"
    )
    .run(ism, familiya, fan ?? null);

  const created = db
    .prepare("SELECT * FROM oqituvchilar WHERE id = ?")
    .get(result.lastInsertRowid);

  res.status(201).json(created);
});

// UPDATE — o'qituvchi ma'lumotini yangilash
app.put("/api/oqituvchilar/:id", (req, res) => {
  const existing = db
    .prepare("SELECT * FROM oqituvchilar WHERE id = ?")
    .get(req.params.id);
  if (!existing) {
    return res.status(404).json({ error: "O'qituvchi topilmadi" });
  }

  const { ism, familiya, fan } = req.body;

  db.prepare(
    `UPDATE oqituvchilar
       SET ism = ?, familiya = ?, fan = ?
     WHERE id = ?`
  ).run(
    ism ?? existing.ism,
    familiya ?? existing.familiya,
    fan ?? existing.fan,
    req.params.id
  );

  const updated = db
    .prepare("SELECT * FROM oqituvchilar WHERE id = ?")
    .get(req.params.id);

  res.json(updated);
});

// DELETE — o'qituvchini o'chirish
app.delete("/api/oqituvchilar/:id", (req, res) => {
  const result = db
    .prepare("DELETE FROM oqituvchilar WHERE id = ?")
    .run(req.params.id);

  if (result.changes === 0) {
    return res.status(404).json({ error: "O'qituvchi topilmadi" });
  }

  res.json({ message: "O'chirildi", id: Number(req.params.id) });
});

/* ============================================================
   O'QUVCHILAR — xuddi o'qituvchilar kabi CRUD
   ============================================================ */

// READ — barcha o'quvchilar
app.get("/api/oquvchilar", (req, res) => {
  const rows = db
    .prepare("SELECT * FROM oquvchilar ORDER BY id DESC")
    .all();
  res.json(rows);
});

// READ — bitta o'quvchi (id bo'yicha)
app.get("/api/oquvchilar/:id", (req, res) => {
  const row = db
    .prepare("SELECT * FROM oquvchilar WHERE id = ?")
    .get(req.params.id);
  if (!row) {
    return res.status(404).json({ error: "O'quvchi topilmadi" });
  }
  res.json(row);
});

// CREATE — yangi o'quvchi qo'shish
app.post("/api/oquvchilar", (req, res) => {
  const { ism, familiya, sinf } = req.body;

  if (!ism || !familiya) {
    return res
      .status(400)
      .json({ error: "ism va familiya majburiy maydonlar" });
  }

  const result = db
    .prepare(
      "INSERT INTO oquvchilar (ism, familiya, sinf) VALUES (?, ?, ?)"
    )
    .run(ism, familiya, sinf ?? null);

  const created = db
    .prepare("SELECT * FROM oquvchilar WHERE id = ?")
    .get(result.lastInsertRowid);

  res.status(201).json(created);
});

// UPDATE — o'quvchi ma'lumotini yangilash
app.put("/api/oquvchilar/:id", (req, res) => {
  const existing = db
    .prepare("SELECT * FROM oquvchilar WHERE id = ?")
    .get(req.params.id);
  if (!existing) {
    return res.status(404).json({ error: "O'quvchi topilmadi" });
  }

  const { ism, familiya, sinf } = req.body;

  db.prepare(
    `UPDATE oquvchilar
       SET ism = ?, familiya = ?, sinf = ?
     WHERE id = ?`
  ).run(
    ism ?? existing.ism,
    familiya ?? existing.familiya,
    sinf ?? existing.sinf,
    req.params.id
  );

  const updated = db
    .prepare("SELECT * FROM oquvchilar WHERE id = ?")
    .get(req.params.id);

  res.json(updated);
});

// DELETE — o'quvchini o'chirish
app.delete("/api/oquvchilar/:id", (req, res) => {
  const result = db
    .prepare("DELETE FROM oquvchilar WHERE id = ?")
    .run(req.params.id);

  if (result.changes === 0) {
    return res.status(404).json({ error: "O'quvchi topilmadi" });
  }

  res.json({ message: "O'chirildi", id: Number(req.params.id) });
});

app.listen(PORT, () => {
  console.log(`Server ishga tushdi: http://localhost:${PORT}`);
});

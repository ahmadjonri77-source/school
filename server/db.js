import Database from "better-sqlite3";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));

// SQLite fayli shu papkada "data.db" nomi bilan saqlanadi
export const db = new Database(join(__dirname, "data.db"));

// Tezroq va ishonchli yozish uchun
db.pragma("journal_mode = WAL");

// Jadval mavjud bo'lmasa yaratamiz
db.exec(`
  CREATE TABLE IF NOT EXISTS oqituvchilar (
    id        INTEGER PRIMARY KEY AUTOINCREMENT,
    ism       TEXT    NOT NULL,
    familiya  TEXT    NOT NULL,
    fan       TEXT,
    created_at TEXT   DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS oquvchilar (
    id        INTEGER PRIMARY KEY AUTOINCREMENT,
    ism       TEXT    NOT NULL,
    familiya  TEXT    NOT NULL,
    sinf      TEXT,
    created_at TEXT   DEFAULT (datetime('now'))
  );
`);

// Baza bo'sh bo'lsa, namuna ma'lumot qo'shamiz
const count = db.prepare("SELECT COUNT(*) AS c FROM oqituvchilar").get();
if (count.c === 0) {
  const insert = db.prepare(
    "INSERT INTO oqituvchilar (ism, familiya, fan) VALUES (?, ?, ?)"
  );
  insert.run("Ali", "Valiyev", "Matematika");
  insert.run("Hasan", "Karimov", "Fizika");
}

// O'quvchilar bazasi bo'sh bo'lsa, namuna ma'lumot qo'shamiz
const countOquvchi = db.prepare("SELECT COUNT(*) AS c FROM oquvchilar").get();
if (countOquvchi.c === 0) {
  const insert = db.prepare(
    "INSERT INTO oquvchilar (ism, familiya, sinf) VALUES (?, ?, ?)"
  );
  insert.run("Sardor", "Aliyev", "9-A");
  insert.run("Malika", "Yusupova", "11-B");
}

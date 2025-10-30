import Database from "better-sqlite3";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dbPath = process.env.DB_FILE || path.join(__dirname, "../data/database.db");
const db = new Database(dbPath);

db.prepare(`
  CREATE TABLE IF NOT EXISTS transportes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    tipo TEXT NOT NULL,
    capacidad INTEGER NOT NULL,
    velocidad REAL NOT NULL,
    combustible TEXT NOT NULL,
    costo_km REAL NOT NULL
  )
`).run();

console.log("Base de datos conectada en:", dbPath);

export default db;

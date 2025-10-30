import db from "../db.js";

export default class Transporte {
  constructor({ id = null, tipo, capacidad, velocidad, combustible, costo_km }) {
    this.id = id;
    this.tipo = tipo;
    this.capacidad = capacidad;
    this.velocidad = velocidad;
    this.combustible = combustible;
    this.costo_km = costo_km;
  }

  static create({ tipo, capacidad, velocidad, combustible, costo_km }) {
    const stmt = db.prepare(`
      INSERT INTO transportes (tipo, capacidad, velocidad, combustible, costo_km)
      VALUES (?, ?, ?, ?, ?)
    `);
    const info = stmt.run(tipo, capacidad, velocidad, combustible, costo_km);
    return info.lastInsertRowid;
  }

  static getAll() {
    return db.prepare("SELECT * FROM transportes ORDER BY id").all();
  }

  static getById(id) {
    return db.prepare("SELECT * FROM transportes WHERE id = ?").get(id);
  }

  static updateById(id, data) {
    const keys = Object.keys(data);
    if (keys.length === 0) return 0;
    const setClause = keys.map(k => `${k} = ?`).join(", ");
    const values = keys.map(k => data[k]);
    const stmt = db.prepare(`UPDATE transportes SET ${setClause} WHERE id = ?`);
    return stmt.run(...values, id).changes;
  }

  static deleteById(id) {
    return db.prepare("DELETE FROM transportes WHERE id = ?").run(id).changes;
  }

  static findByRange(field, min, max) {
    const stmt = db.prepare(`
      SELECT * FROM transportes WHERE ${field} BETWEEN ? AND ?
    `);
    return stmt.all(min, max);
  }

  static aggregate(field, op) {
    const validOps = ["SUM", "COUNT", "AVG"];
    if (!validOps.includes(op.toUpperCase())) throw new Error("Operación inválida");
    const sql = `SELECT ${op.toUpperCase()}(${field}) AS resultado FROM transportes`;
    return db.prepare(sql).get().resultado;
  }
}

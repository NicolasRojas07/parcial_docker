import express from "express";
import Transporte from "../models/Transporte.js";

const router = express.Router();

router.post("/", (req, res) => {
  try {
    const id = Transporte.create(req.body);
    res.status(201).json({ id });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.get("/", (req, res) => {
  res.json(Transporte.getAll());
});

router.get("/buscar/rango", (req, res) => {
  const { field = "capacidad", min = 0, max = 1000 } = req.query;
  try {
    res.json(Transporte.findByRange(field, Number(min), Number(max)));
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.get("/agregado", (req, res) => {
  const { field = "costo_km", op = "AVG" } = req.query;
  try {
    res.json({ resultado: Transporte.aggregate(field, op) });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.get("/:id", (req, res) => {
  const item = Transporte.getById(Number(req.params.id));
  if (!item) return res.status(404).json({ error: "No encontrado" });
  res.json(item);
});

router.patch("/:id", (req, res) => {
  const changes = Transporte.updateById(Number(req.params.id), req.body);
  res.json({ updated: changes > 0 });
});

router.delete("/:id", (req, res) => {
  const deleted = Transporte.deleteById(Number(req.params.id));
  res.json({ deleted: deleted > 0 });
});

export default router;

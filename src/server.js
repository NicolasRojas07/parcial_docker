import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import transportesRouter from "./routes/transportes.js";
import "./db.js"; 

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());
app.use("/transportes", transportesRouter);

app.get("/", (req, res) => {
  res.json({ ok: true, message: "API de Transporte funcionando" });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});

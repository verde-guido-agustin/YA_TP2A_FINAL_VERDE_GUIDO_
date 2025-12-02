import express from "express";
import router from "./src/router/router.js";

const app = express();

app.use(express.json());

app.use('/corredores', router);

app.use((_req, res) => {
  res.status(404).json({
    errorMsg: 'Ruta no encontrada'
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
  console.log(`Endpoints:`);
  console.log(` - POST http://localhost:${PORT}/corredores`);
});
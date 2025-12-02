import { Router } from "express";
import Controller from "../controller/Controller.js";

const router = Router();
const controller = new Controller();

router.post("/", controller.registrarCorredor);

export default router;
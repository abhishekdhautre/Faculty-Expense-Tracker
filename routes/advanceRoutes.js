import express from "express";
import { submitAdvance, getAdvance } from "../controllers/advanceController.js";

const router = express.Router();

router.post("/", submitAdvance);
router.get("/", getAdvance);

export default router;

import express from "express";
import { submitSettlement, getSettlement } from "../controllers/settlementController.js";

const router = express.Router();

router.post("/", submitSettlement);
router.get("/", getSettlement);

export default router;

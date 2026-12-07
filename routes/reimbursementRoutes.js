import express from "express";
import { submitReimbursement, getReimbursement } from "../controllers/reimbursementController.js";

const router = express.Router();

router.post("/", submitReimbursement);
router.get("/", getReimbursement);

export default router;

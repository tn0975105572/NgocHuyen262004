import express from "express";

import { checkPermission } from "../middleware/checkPermission";
import {
  getAccounts,
  getAccountById,
  createAccount,
  updateAccount,
  deleteAccount,
  sendEmail,
} from "../controllers/account.js";

const router = express.Router();

router.get("/account/get-all", getAccounts);
router.get("/account/get-data-by-id/:id",  getAccountById);
router.post("/account/create",  createAccount);
router.put("/account/update", updateAccount);
router.delete("/account/delete/:id", deleteAccount);
router.post("/account/send-email", sendEmail);

export default router;

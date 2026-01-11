import { Router } from "express";
import contactController from "../controllers/contact.controller";
import { validateCreateContact } from "../validators/contact.validator";

const router = Router();
router.post("/", validateCreateContact, contactController.create);
router.get("/", contactController.getAll);
router.get("/history", contactController.getHistory);
router.put("/:id", contactController.update);
router.delete("/:id", contactController.delete);

export default router;

import { Router } from "express";
import {
  createGroup,
  getGroups,
  getGroupById,
  updateGroup,
  deleteGroup,
  addContactToGroup,
  removeContactFromGroup,
  getGroupsByContact,
} from "../controllers/group.controller";
import { validateContactGroup } from "../validators/search.validator";

const router = Router();

// Group CRUD operations
router.post("/", validateContactGroup, createGroup);
router.get("/", getGroups);
router.get("/:groupId", getGroupById);
router.put("/:groupId", validateContactGroup, updateGroup);
router.delete("/:groupId", deleteGroup);

// Group membership operations
router.post("/:groupId/contacts/:contactId", addContactToGroup);
router.delete(
  "/:groupId/contacts/:contactId",
  removeContactFromGroup
);

// Get groups for a contact
router.get("/contact/:contactId", getGroupsByContact);

export default router;

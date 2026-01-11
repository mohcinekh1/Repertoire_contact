import { Router } from "express";
import {
  searchContacts,
  getMutualFriends,
  getContactsByDegrees,
} from "../controllers/search.controller";
import {
  validateSearch,
  validateDegreeFilter,
} from "../validators/search.validator";

const router = Router();

// Search contacts by name, email, or phone
router.get("/search", validateSearch, searchContacts);

// Get mutual friends between two contacts
router.get(
  "/mutual-friends/:contactId1/:contactId2",
  getMutualFriends
);

// Get contacts within N degrees of separation
router.get(
  "/:contactId/degrees",
  validateDegreeFilter,
  getContactsByDegrees
);

export default router;

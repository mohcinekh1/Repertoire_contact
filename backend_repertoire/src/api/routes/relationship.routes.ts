import { Router } from "express";
import relationshipController from "../controllers/relationship.controller";
import { validateRelationship } from "../validators/relationships/relationship.validator";
import {
  addFriendSchema,
  blockContactSchema,
  addFamilySchema,
  addWorkSchema,
  removeFriendSchema,
  removeWorkSchema,
  unblockContactSchema,
  removeFamilySchema,
  deleteRelationshipSchema,
} from "../validators/relationships/relationship.schemas";

const router = Router();

router.post(
  "/add-friend",
  validateRelationship(addFriendSchema),
  relationshipController.addFriend
);
router.post(
  "/block-contact",
  validateRelationship(blockContactSchema),
  relationshipController.blockContact
);
router.post(
  "/add-family",
  validateRelationship(addFamilySchema),
  relationshipController.addFamilyRelation
);
router.post(
  "/add-work",
  validateRelationship(addWorkSchema),
  relationshipController.addWorkRelation
);
router.post(
  "/remove-friend",
  validateRelationship(removeFriendSchema),
  relationshipController.removeFriend
);
router.post(
  "/remove-work",
  validateRelationship(removeWorkSchema),
  relationshipController.removeWorkRelation
);
router.post(
  "/unblock-contact",
  validateRelationship(unblockContactSchema),
  relationshipController.unblockContact
);
router.post(
  "/remove-family",
  validateRelationship(removeFamilySchema),
  relationshipController.removeFamilyRelation
);
router.post(
  "/delete",
  validateRelationship(deleteRelationshipSchema),
  relationshipController.deleteRelationship
);

router.get("/:id", relationshipController.getRelations);

export default router;

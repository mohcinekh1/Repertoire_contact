import { RelationType } from "../entities/Relationship";

export const RELATION_PRIORITY: Record<RelationType, number> = {
  [RelationType.BLOCKED]: 4,
  [RelationType.FAMILY_OF]: 3,
  [RelationType.FRIEND_OF]: 2,
  [RelationType.WORKS_WITH]: 1,
  [RelationType.WAS_FRIEND_OF]: 0,
  [RelationType.WAS_WORKS_WITH]: 0,
  [RelationType.WAS_BLOCKED]: 0,
};

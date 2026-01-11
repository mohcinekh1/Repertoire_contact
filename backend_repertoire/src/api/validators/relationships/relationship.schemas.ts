import { z } from "zod";

export const RelationshipTypeSchema = {
  fromId: z.string(),

  toId: z.string(),
};

export const addFriendSchema = z.object({
  ...RelationshipTypeSchema,
});

export const blockContactSchema = z.object({
  ...RelationshipTypeSchema,
});
export const addFamilySchema = z.object({
  ...RelationshipTypeSchema,
});
export const addWorkSchema = z.object({
  ...RelationshipTypeSchema,
});

export const removeFriendSchema = z.object({
  ...RelationshipTypeSchema,
});

export const removeWorkSchema = z.object({
  ...RelationshipTypeSchema,
});

export const removeFamilySchema = z.object({
  ...RelationshipTypeSchema,
});

export const unblockContactSchema = z.object({
  ...RelationshipTypeSchema,
});

export const deleteRelationshipSchema = z.object({
  ...RelationshipTypeSchema,
  type: z.string(),
});

import { AppError } from "../../../utils/AppError";
import { IRelationshipRepository } from "../../repositories/IRelationshipRepository";

export async function ensureNoSelfRelation(
  fromId: string,
  toId: string
): Promise<void> {
  if (fromId === toId) {
    throw new AppError("Cannot create a relationship with yourself", 400);
  }
}
export async function ensureNotBlocked(
  relationshipRepository: IRelationshipRepository,
  fromId: string,
  toId: string
) {
  const firstRelation = await relationshipRepository.findRelation(fromId, toId);
  const secondRelation = await relationshipRepository.findRelation(
    toId,
    fromId
  );
  if (
    (firstRelation && firstRelation.type === "BLOCKED") ||
    (secondRelation && secondRelation.type === "BLOCKED")
  ) {
    throw new AppError(
      "Cannot create relationship: one of the contacts has blocked the other",
      400
    );
  }
}

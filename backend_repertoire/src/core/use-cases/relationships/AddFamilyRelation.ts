import e from "express";
import { RelationType } from "../../entities/Relationship";
import { IRelationshipRepository } from "../../repositories/IRelationshipRepository";
import { ensureNoSelfRelation, ensureNotBlocked } from "./helpers";
import { AppError } from "../../../utils/AppError";

export class AddFamilyRelation {
  constructor(private relationshipRepository: IRelationshipRepository) {}
  async execute(fromId: string, toId: string): Promise<void> {
    await ensureNoSelfRelation(fromId, toId);
    await ensureNotBlocked(this.relationshipRepository, fromId, toId);

    const existingRelations = await this.relationshipRepository.findRelation(
      fromId,
      toId
    );
    if (existingRelations?.type === RelationType.FAMILY_OF)
      throw new AppError("contacts are already family", 400);
    await this.relationshipRepository.add(fromId, toId, RelationType.FAMILY_OF);
    await this.relationshipRepository.add(toId, fromId, RelationType.FAMILY_OF);
  }
}

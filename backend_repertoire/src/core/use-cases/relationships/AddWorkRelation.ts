import { th } from "zod/locales";
import { RelationType } from "../../entities/Relationship";
import { IRelationshipRepository } from "../../repositories/IRelationshipRepository";
import { ensureNoSelfRelation, ensureNotBlocked } from "./helpers";
import { AppError } from "../../../utils/AppError";

export class AddWorkRelation {
  constructor(private relationshipRepository: IRelationshipRepository) {}
  async execute(fromId: string, toId: string): Promise<void> {
    await ensureNoSelfRelation(fromId, toId);
    await ensureNotBlocked(this.relationshipRepository, fromId, toId);

    const existingRelations = await this.relationshipRepository.findRelation(
      fromId,
      toId
    );
    if (existingRelations?.type === RelationType.WORKS_WITH)
      throw new AppError("Work relation already exists", 400);

    await this.relationshipRepository.add(
      fromId,
      toId,
      RelationType.WORKS_WITH
    );
    await this.relationshipRepository.add(
      toId,
      fromId,
      RelationType.WORKS_WITH
    );
  }
}

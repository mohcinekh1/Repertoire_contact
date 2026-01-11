import { IRelationshipRepository } from "../../repositories/IRelationshipRepository";
import { RelationType } from "../../entities/Relationship";
import { AppError } from "../../../utils/AppError";
import { ensureNoSelfRelation } from "./helpers";

export class BlockContact {
  constructor(private relationshipRepository: IRelationshipRepository) {}
  async execute(blockerId: string, blockedId: string): Promise<void> {

    await ensureNoSelfRelation(blockerId, blockedId);

  
    if (blockerId === blockedId) {
      throw new AppError("Cannot block yourself", 400);
    }
    await this.relationshipRepository.add(
      blockerId,
      blockedId,
      RelationType.BLOCKED
    );
  }
}

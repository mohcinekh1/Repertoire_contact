import { IRelationshipRepository } from "../../repositories/IRelationshipRepository";
import { RelationType } from "../../entities/Relationship";
import { AppError } from "../../../utils/AppError";

export class UnblockContact {
  constructor(private relationshipRepository: IRelationshipRepository) {}
  
  async execute(blockerId: string, blockedId: string): Promise<void> {
    // Check if the contact is currently blocked
    const relation = await this.relationshipRepository.findRelation(blockerId, blockedId);
    
    if (!relation || relation.type !== RelationType.BLOCKED) {
      throw new AppError("This contact is not currently blocked", 400);
    }

    // Remove the BLOCKED relationship (unidirectional)
    await this.relationshipRepository.remove(blockerId, blockedId, RelationType.BLOCKED);

    // Add WAS_BLOCKED relationship (unidirectional) to maintain history
    await this.relationshipRepository.add(blockerId, blockedId, RelationType.WAS_BLOCKED);
  }
}

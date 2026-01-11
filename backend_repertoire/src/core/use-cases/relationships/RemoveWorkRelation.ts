import { IRelationshipRepository } from "../../repositories/IRelationshipRepository";
import { RelationType } from "../../entities/Relationship";
import { AppError } from "../../../utils/AppError";

export class RemoveWorkRelation {
  constructor(private relationshipRepository: IRelationshipRepository) {}
  
  async execute(fromId: string, toId: string): Promise<void> {
    // Check if they currently work together
    const relation = await this.relationshipRepository.findRelation(fromId, toId);
    
    if (!relation || relation.type !== RelationType.WORKS_WITH) {
      throw new AppError("No active work relationship exists between these contacts", 400);
    }

    // Remove the WORKS_WITH relationship (bidirectional)
    await this.relationshipRepository.remove(fromId, toId, RelationType.WORKS_WITH);
    await this.relationshipRepository.remove(toId, fromId, RelationType.WORKS_WITH);

    // Add WAS_WORKS_WITH relationship (bidirectional) to maintain history
    await this.relationshipRepository.add(fromId, toId, RelationType.WAS_WORKS_WITH);
    await this.relationshipRepository.add(toId, fromId, RelationType.WAS_WORKS_WITH);
  }
}

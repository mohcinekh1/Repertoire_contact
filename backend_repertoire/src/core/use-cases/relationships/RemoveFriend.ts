import { IRelationshipRepository } from "../../repositories/IRelationshipRepository";
import { RelationType } from "../../entities/Relationship";
import { AppError } from "../../../utils/AppError";

export class RemoveFriend {
  constructor(private relationshipRepository: IRelationshipRepository) {}
  
  async execute(fromId: string, toId: string): Promise<void> {
    // Check if they are currently friends
    const relation = await this.relationshipRepository.findRelation(fromId, toId);
    
    if (!relation || relation.type !== RelationType.FRIEND_OF) {
      throw new AppError("No active friendship exists between these contacts", 400);
    }

    // Remove the FRIEND_OF relationship (bidirectional)
    await this.relationshipRepository.remove(fromId, toId, RelationType.FRIEND_OF);
    await this.relationshipRepository.remove(toId, fromId, RelationType.FRIEND_OF);

    // Add WAS_FRIEND_OF relationship (bidirectional) to maintain history
    await this.relationshipRepository.add(fromId, toId, RelationType.WAS_FRIEND_OF);
    await this.relationshipRepository.add(toId, fromId, RelationType.WAS_FRIEND_OF);
  }
}

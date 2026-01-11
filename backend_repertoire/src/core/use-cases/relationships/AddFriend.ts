import { IRelationshipRepository } from "../../repositories/IRelationshipRepository";
import { RelationType } from "../../entities/Relationship";
import { AppError } from "../../../utils/AppError";
import { ensureNoSelfRelation, ensureNotBlocked } from "./helpers";
export class AddFriend {
  constructor(private relationshipRepository: IRelationshipRepository) {}
  async execute(fromId: string, toId: string): Promise<void> {
    await ensureNoSelfRelation(fromId, toId);
    await ensureNotBlocked(this.relationshipRepository, fromId, toId);

    const existingRelation = await this.relationshipRepository.findRelation(
      fromId,
      toId
    );
   
    if (existingRelation?.type === RelationType.FRIEND_OF) {
      throw new AppError("You are already friends with this contact", 400);
    }

    await this.relationshipRepository.add(fromId, toId, RelationType.FRIEND_OF);
    await this.relationshipRepository.add(toId, fromId, RelationType.FRIEND_OF);
  }
}

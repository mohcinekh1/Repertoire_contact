import { IRelationshipRepository } from "../../repositories/IRelationshipRepository";
import { RelationType } from "../../entities/Relationship";

export class DeleteRelationship {
    constructor(private relationshipRepository: IRelationshipRepository) { }

    async execute(fromId: string, toId: string, type: RelationType): Promise<void> {
        // Directly remove the relationship without creating history
        // This is used for deleting history items or force cleaning
        await this.relationshipRepository.remove(fromId, toId, type);

        // Also try to remove the reverse if it exists (for bidirectional consistnecy)
        // For WAS_ types, they are usually bidirectional too.
        await this.relationshipRepository.remove(toId, fromId, type);
    }
}

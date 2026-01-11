import { IRelationshipRepository } from "../../repositories/IRelationshipRepository";
import { RelationType } from "../../entities/Relationship";
import { AppError } from "../../../utils/AppError";

export class RemoveFamilyRelation {
    constructor(private relationshipRepository: IRelationshipRepository) { }

    async execute(fromId: string, toId: string): Promise<void> {
        // Check if they are currently family
        const relation = await this.relationshipRepository.findRelation(fromId, toId);

        if (!relation || relation.type !== RelationType.FAMILY_OF) {
            throw new AppError("No active family relationship exists between these contacts", 400);
        }

        // Remove the FAMILY_OF relationship (bidirectional)
        await this.relationshipRepository.remove(fromId, toId, RelationType.FAMILY_OF);
        await this.relationshipRepository.remove(toId, fromId, RelationType.FAMILY_OF);

        // Add WAS_FAMILY_OF relationship (bidirectional) to maintain history
        await this.relationshipRepository.add(fromId, toId, RelationType.WAS_FAMILY_OF);
        await this.relationshipRepository.add(toId, fromId, RelationType.WAS_FAMILY_OF);
    }
}

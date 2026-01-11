import { IRelationshipRepository } from "../../repositories/IRelationshipRepository";
export class GetRelations {
  constructor(private relationshipRepository: IRelationshipRepository) {}
  async execute(fromId: string): Promise<{ contact: any; type: string }[]> {
    return this.relationshipRepository.findAll(fromId);
  }
}

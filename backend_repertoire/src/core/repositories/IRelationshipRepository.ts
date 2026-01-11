import { RelationType } from "../entities/Relationship";

export interface IRelationshipRepository {
  add(fromId: string, toId: string, type: RelationType): Promise<void>;
  findAll(fromId: string): Promise<{ contact: any; type: RelationType }[]>;
  findRelation(
    fromId: string,
    toId: string
  ): Promise<{ type: RelationType } | null>;
  remove(fromId: string, toId: string, type: RelationType): Promise<void>;
}

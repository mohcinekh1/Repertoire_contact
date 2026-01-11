import { runquery } from "../db/neo4jQuery";
import { IRelationshipRepository } from "../../core/repositories/IRelationshipRepository";
import { RelationType } from "../../core/entities/Relationship";

export class RelationshipNeo4jRepository implements IRelationshipRepository {
  async add(fromId: string, toId: string, type: RelationType): Promise<void> {
    await runquery(
      `MATCH (c:Contact { id: $fromId }), (b:Contact { id: $toId })
      MERGE (c)-[r:${type}]->(b)`,
      { fromId, toId }
    );
  }
  async findAll(
    fromId: string
  ): Promise<{ contact: any; type: RelationType }[]> {
    const result = await runquery(
      `MATCH (c:Contact { id: $fromId})-[r]->(other:Contact)
      WHERE type(r) <> 'BLOCKED'
      RETURN other, type(r) AS relationType
      `,
      { fromId }
    );
    return result.records.map((record) => ({
      contact: record.get("other").properties,
      type: record.get("relationType") as RelationType,
    }));
  }
  async findRelation(
    fromId: string,
    toId: string
  ): Promise<{ type: RelationType } | null> {
    const result = await runquery(
      `MATCH (c1:Contact { id: $fromId })-[r]->(c2:Contact { id: $toId })
      RETURN type(r) AS relationType
      `,
      { fromId, toId }
    );
    if (result.records.length === 0) {
      return null;
    }
    return { type: result.records[0].get("relationType") as RelationType };
  }
  async remove(fromId: string, toId: string, type: RelationType): Promise<void> {
    await runquery(
      `MATCH (c1:Contact { id: $fromId })-[r:${type}]->(c2:Contact { id: $toId })
      DELETE r`,
      { fromId, toId }
    );
  }
}

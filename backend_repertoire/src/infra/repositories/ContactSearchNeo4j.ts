import { runquery } from "../db/neo4jQuery";
import { IContactSearchRepository } from "../../core/repositories/IContactSearchRepository";
import { Contact } from "../../core/entities/Contact";

export class ContactSearchNeo4jRepository implements IContactSearchRepository {
  async searchContacts(query: string): Promise<Contact[]> {
    const searchQuery = `
      MATCH (c:Contact)
      WHERE c.name =~ $pattern
         OR c.email =~ $pattern
         OR c.phone =~ $pattern
      RETURN c
      LIMIT 20
    `;

    const pattern = `(?i).*${query}.*`;
    const result = await runquery(searchQuery, { pattern });

    return result.records.map((record) => record.get("c").properties as Contact);
  }

  async getContactsByRelationType(
    relationType: string,
    fromId?: string
  ): Promise<Contact[]> {
    let query = `
      MATCH (c:Contact)-[:${relationType}]-(other:Contact)
      RETURN DISTINCT c
    `;

    let params: any = {};

    if (fromId) {
      query = `
        MATCH (from:Contact { id: $fromId })-[:${relationType}]->(c:Contact)
        RETURN c
      `;
      params = { fromId };
    }

    const result = await runquery(query, params);
    return result.records.map((record) => record.get("c").properties as Contact);
  }

  async getMutualFriends(
    contactId1: string,
    contactId2: string
  ): Promise<Contact[]> {
    const query = `
      MATCH (c1:Contact { id: $contactId1 })-[:FRIEND_OF]-(mutual:Contact)-[:FRIEND_OF]-(c2:Contact { id: $contactId2 })
      RETURN DISTINCT mutual
    `;

    const result = await runquery(query, { contactId1, contactId2 });
    return result.records.map((record) => record.get("mutual").properties as Contact);
  }

  async getContactsByDegrees(
    contactId: string,
    degrees: number
  ): Promise<Contact[]> {
    const relationshipPattern = Array(degrees).fill("[r]").join("-");
    const query = `
      MATCH (start:Contact { id: $contactId })-${relationshipPattern}-(c:Contact)
      WHERE c.id <> $contactId
      RETURN DISTINCT c
      LIMIT 100
    `;

    const result = await runquery(query, { contactId });
    return result.records.map((record) => record.get("c").properties as Contact);
  }

  async getRelationshipTimeline(
    fromId: string,
    toId: string
  ): Promise<
    Array<{
      type: string;
      createdAt: Date;
      notes?: string;
    }>
  > {
    const query = `
      MATCH (from:Contact { id: $fromId })-[r]-(to:Contact { id: $toId })
      RETURN {
        type: type(r),
        createdAt: r.createdAt,
        notes: r.notes
      } AS rel
      ORDER BY rel.createdAt DESC
    `;

    const result = await runquery(query, { fromId, toId });
    return result.records.map((record) => {
      const rel = record.get("rel");
      return {
        type: rel.type,
        createdAt: rel.createdAt
          ? new Date(rel.createdAt)
          : new Date(),
        notes: rel.notes,
      };
    });
  }
}

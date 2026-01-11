import { runquery } from "../db/neo4jQuery";
import { IContactGroupRepository } from "../../core/repositories/IContactGroupRepository";
import { ContactGroup } from "../../core/entities/ContactGroup";

export class ContactGroupNeo4jRepository implements IContactGroupRepository {
  async create(group: ContactGroup): Promise<ContactGroup> {
    await runquery(
      `CREATE (g:ContactGroup {
        id: $id,
        name: $name,
        description: $description,
        type: $type,
        createdAt: $createdAt,
        updatedAt: $updatedAt
      })`,
      {
        id: group.id,
        name: group.name,
        description: group.description || "",
        type: group.type,
        createdAt: group.createdAt.toISOString(),
        updatedAt: group.updatedAt.toISOString(),
      }
    );

    // Add contacts to group
    for (const contactId of group.contactIds) {
      await runquery(
        `MATCH (g:ContactGroup { id: $groupId }), (c:Contact { id: $contactId })
         CREATE (g)-[:CONTAINS]->(c)`,
        { groupId: group.id, contactId }
      );
    }

    return group;
  }

  async findById(id: string): Promise<ContactGroup | null> {
    const result = await runquery(
      `MATCH (g:ContactGroup { id: $id })
       OPTIONAL MATCH (g)-[:CONTAINS]->(c:Contact)
       RETURN g, collect(c.id) AS contactIds`,
      { id }
    );

    if (result.records.length === 0) return null;

    const record = result.records[0];
    const g = record.get("g").properties;
    const contactIds = record.get("contactIds");

    return {
      id: g.id,
      name: g.name,
      description: g.description,
      type: g.type,
      contactIds: contactIds.filter((id: any) => id !== null),
      createdAt: new Date(g.createdAt),
      updatedAt: new Date(g.updatedAt),
    };
  }

  async findAll(): Promise<ContactGroup[]> {
    const result = await runquery(
      `MATCH (g:ContactGroup)
       OPTIONAL MATCH (g)-[:CONTAINS]->(c:Contact)
       RETURN g, collect(c.id) AS contactIds`
    );

    return result.records.map((record) => {
      const g = record.get("g").properties;
      const contactIds = record.get("contactIds");
      return {
        id: g.id,
        name: g.name,
        description: g.description,
        type: g.type,
        contactIds: contactIds.filter((id: any) => id !== null),
        createdAt: new Date(g.createdAt),
        updatedAt: new Date(g.updatedAt),
      };
    });
  }

  async update(
    id: string,
    group: Partial<ContactGroup>
  ): Promise<ContactGroup> {
    const updates: string[] = [];
    const params: any = { id };

    if (group.name) {
      updates.push("g.name = $name");
      params.name = group.name;
    }
    if (group.description !== undefined) {
      updates.push("g.description = $description");
      params.description = group.description;
    }

    updates.push("g.updatedAt = $updatedAt");
    params.updatedAt = new Date().toISOString();

    if (updates.length > 1) {
      await runquery(`MATCH (g:ContactGroup { id: $id }) SET ${updates.join(", ")}`, params);
    }

    const updated = await this.findById(id);
    if (!updated) throw new Error("Group not found");
    return updated;
  }

  async delete(id: string): Promise<void> {
    await runquery(
      `MATCH (g:ContactGroup { id: $id }) DETACH DELETE g`,
      { id }
    );
  }

  async addContactToGroup(groupId: string, contactId: string): Promise<void> {
    await runquery(
      `MATCH (g:ContactGroup { id: $groupId }), (c:Contact { id: $contactId })
       MERGE (g)-[:CONTAINS]->(c)`,
      { groupId, contactId }
    );
  }

  async removeContactFromGroup(
    groupId: string,
    contactId: string
  ): Promise<void> {
    await runquery(
      `MATCH (g:ContactGroup { id: $groupId })-[r:CONTAINS]->(c:Contact { id: $contactId })
       DELETE r`,
      { groupId, contactId }
    );
  }

  async getGroupsByContact(contactId: string): Promise<ContactGroup[]> {
    const result = await runquery(
      `MATCH (g:ContactGroup)-[:CONTAINS]->(c:Contact { id: $contactId })
       OPTIONAL MATCH (g)-[:CONTAINS]->(other:Contact)
       RETURN g, collect(other.id) AS contactIds`,
      { contactId }
    );

    return result.records.map((record) => {
      const g = record.get("g").properties;
      const contactIds = record.get("contactIds");
      return {
        id: g.id,
        name: g.name,
        description: g.description,
        type: g.type,
        contactIds: contactIds.filter((id: any) => id !== null),
        createdAt: new Date(g.createdAt),
        updatedAt: new Date(g.updatedAt),
      };
    });
  }
}

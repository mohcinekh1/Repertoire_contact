import { runquery } from "../db/neo4jQuery";
import { Contact } from "../../core/entities/Contact";
import { IContactRepository } from "../../core/repositories/IContactRepository";
import { resolveRelations } from "../../core/domain/relationResolver";

export class ContactNeo4jRepository implements IContactRepository {
  async createContact(contact: Contact): Promise<Contact> {
    await runquery(
      "CREATE (c:Contact {id: $id, name: $name, email: $email, phone: $phone, imageUrl: $imageUrl, tags: $tags})",
      {
        id: contact.id,
        name: contact.name,
        email: contact.email,
        phone: contact.phone,
        imageUrl: contact.imageUrl || null,
        tags: contact.tags || [],
      }
    );
    return contact;
  }
  // async findAllContacts(): Promise<Contact[]> {
  //   const result = await runquery(`
  //   MATCH (c:Contact)
  //   OPTIONAL MATCH (c)-[r]->(related:Contact)
  //   RETURN c, collect({
  //     type: type(r),
  //     contact: related
  //   }) AS relations
  // `);

  //   return result.records.map((record) => {
  //     const contact = record.get("c").properties;

  //     const relations = record
  //       .get("relations")
  //       .filter((r: any) => r.contact !== null)
  //       .map((r: any) => ({
  //         type: r.type,
  //         contact: r.contact.properties,
  //       }));

  //     return {
  //       ...contact,
  //       relations,
  //     };
  //   });
  // }
  async findAllContacts(): Promise<any[]> {
    const result = await runquery(`
    MATCH (c:Contact)
    OPTIONAL MATCH (c)-[r]->(related:Contact)
    RETURN c, collect({
      type: type(r),
      contact: related
    }) AS relations
  `);

    return result.records.map((record) => {
      const contact = record.get("c").properties;

      const rawRelations = record
        .get("relations")
        .filter((r: any) => r.contact !== null)
        .map((r: any) => ({
          type: r.type,
          contact: r.contact.properties,
        }));

      // Return both raw relations for history and resolved for display
      return {
        ...contact,
        relations: rawRelations,
        resolvedRelations: resolveRelations(rawRelations),
      };
    });
  }
  async findContactById(id: string): Promise<Contact | null> {
    const result = await runquery("MATCH (c:Contact {id: $id}) RETURN c", {
      id,
    });
    return result.records.length
      ? (result.records[0].get("c").properties as Contact)
      : null;
  }

  async updateContact(id: string, contact: Partial<Contact>): Promise<Contact> {
    await runquery("MATCH (c:Contact {id: $id}) SET c += $props", {
      id,
      props: contact,
    });
    const updated = await this.findContactById(id);
    if (!updated) throw new Error("Contact not found after update");
    return updated;
  }

  async deleteContact(id: string): Promise<void> {
    await runquery("MATCH (c:Contact {id: $id}) DETACH DELETE c", {
      id,
    });
  }
}

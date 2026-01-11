import { Contact } from "../entities/Contact";

export interface IContactSearchRepository {
  // Search by name, email, or phone
  searchContacts(query: string): Promise<Contact[]>;

  // Filter by relationship type
  getContactsByRelationType(
    relationType: string,
    fromId?: string
  ): Promise<Contact[]>;

  // Find mutual friends between two contacts
  getMutualFriends(contactId1: string, contactId2: string): Promise<Contact[]>;

  // Get contacts within N degrees of separation
  getContactsByDegrees(
    contactId: string,
    degrees: number
  ): Promise<Contact[]>;

  // Get relationship timeline
  getRelationshipTimeline(
    fromId: string,
    toId: string
  ): Promise<Array<{
    type: string;
    createdAt: Date;
    notes?: string;
  }>>;
}

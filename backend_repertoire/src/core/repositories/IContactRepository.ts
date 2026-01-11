import { Contact } from "../entities/Contact";
export interface IContactRepository {
  createContact(contact: Contact): Promise<Contact>;
  findAllContacts(): Promise<Contact[]>;
  findContactById(id: string): Promise<Contact | null>;
  updateContact(id: string, contact: Partial<Contact>): Promise<Contact>;
  deleteContact(id: string): Promise<void>;
}

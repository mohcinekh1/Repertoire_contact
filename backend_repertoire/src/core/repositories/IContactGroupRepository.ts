import { ContactGroup } from "../entities/ContactGroup";

export interface IContactGroupRepository {
  create(group: ContactGroup): Promise<ContactGroup>;
  findById(id: string): Promise<ContactGroup | null>;
  findAll(): Promise<ContactGroup[]>;
  update(id: string, group: Partial<ContactGroup>): Promise<ContactGroup>;
  delete(id: string): Promise<void>;
  addContactToGroup(groupId: string, contactId: string): Promise<void>;
  removeContactFromGroup(groupId: string, contactId: string): Promise<void>;
  getGroupsByContact(contactId: string): Promise<ContactGroup[]>;
}

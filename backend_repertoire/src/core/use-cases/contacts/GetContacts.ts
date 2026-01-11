import { IContactRepository } from "../../repositories/IContactRepository";

export class GetContactsUseCase {
  constructor(private contactRepository: IContactRepository) {}
  async execute() {
    const contacts = await this.contactRepository.findAllContacts();
    // Return contacts with resolved relations
    return contacts.map((contact: any) => ({
      id: contact.id,
      name: contact.name,
      email: contact.email,
      phone: contact.phone,
      relations: contact.resolvedRelations || [],
    }));
  }
}

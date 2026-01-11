import { IContactRepository } from "../../repositories/IContactRepository";
import { Contact } from "../../entities/Contact";
import { randomUUID } from "crypto";
import { AppError } from "../../../utils/AppError";

export class CreateContactUseCase {
  constructor(private contactRepository: IContactRepository) {}
  async execute(data: Omit<Contact, "id">): Promise<Contact> {
    if (!data.name) {
      throw new AppError("Name is required", 400);
    }
    const contact: Contact = {
      id: randomUUID(),
      ...data,
    };
    await this.contactRepository.createContact(contact);
    return contact;
  }
}

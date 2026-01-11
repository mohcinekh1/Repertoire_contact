import { IContactRepository } from "../../repositories/IContactRepository";
import { Contact } from "../../entities/Contact";

export class UpdateContactUseCase {
    constructor(private contactRepository: IContactRepository) { }

    async execute(id: string, contact: Partial<Contact>): Promise<Contact> {
        return await this.contactRepository.updateContact(id, contact);
    }
}

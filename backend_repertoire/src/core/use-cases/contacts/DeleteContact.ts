import { IContactRepository } from "../../repositories/IContactRepository";

export class DeleteContactUseCase {
    constructor(private contactRepository: IContactRepository) { }

    async execute(id: string): Promise<void> {
        await this.contactRepository.deleteContact(id);
    }
}

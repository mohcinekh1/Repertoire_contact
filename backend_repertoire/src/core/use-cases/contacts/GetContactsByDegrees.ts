import { IContactSearchRepository } from "../../repositories/IContactSearchRepository";

export class GetContactsByDegreesUseCase {
  constructor(private searchRepository: IContactSearchRepository) {}

  async execute(contactId: string, degrees: number) {
    if (degrees < 1 || degrees > 5) {
      throw new Error("Degrees must be between 1 and 5");
    }
    return await this.searchRepository.getContactsByDegrees(contactId, degrees);
  }
}

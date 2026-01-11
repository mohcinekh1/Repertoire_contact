import { IContactSearchRepository } from "../../repositories/IContactSearchRepository";

export class SearchContactsUseCase {
  constructor(private searchRepository: IContactSearchRepository) {}

  async execute(query: string) {
    if (!query || query.trim().length < 2) {
      throw new Error("Search query must be at least 2 characters");
    }
    return await this.searchRepository.searchContacts(query.trim());
  }
}

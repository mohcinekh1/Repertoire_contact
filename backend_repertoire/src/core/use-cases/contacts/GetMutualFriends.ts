import { IContactSearchRepository } from "../../repositories/IContactSearchRepository";

export class GetMutualFriendsUseCase {
  constructor(private searchRepository: IContactSearchRepository) {}

  async execute(contactId1: string, contactId2: string) {
    if (contactId1 === contactId2) {
      throw new Error("Cannot find mutual friends with the same contact");
    }
    return await this.searchRepository.getMutualFriends(contactId1, contactId2);
  }
}

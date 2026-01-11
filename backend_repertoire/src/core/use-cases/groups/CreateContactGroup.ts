import { IContactGroupRepository } from "../../repositories/IContactGroupRepository";
import { ContactGroup } from "../../entities/ContactGroup";
import { randomUUID } from "crypto";

export class CreateContactGroupUseCase {
  constructor(private groupRepository: IContactGroupRepository) {}

  async execute(
    name: string,
    description?: string,
    contactIds: string[] = []
  ): Promise<ContactGroup> {
    if (!name || name.trim().length === 0) {
      throw new Error("Group name is required");
    }

    const group: ContactGroup = {
      id: randomUUID(),
      name: name.trim(),
      description,
      type: "custom",
      contactIds,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    return await this.groupRepository.create(group);
  }
}

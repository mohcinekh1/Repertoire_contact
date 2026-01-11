import { IContactRepository } from "../../repositories/IContactRepository";
import { RelationType } from "../../entities/Relationship";

interface RelationInfo {
  type: RelationType;
  contact: {
    id: string;
    name: string;
    email?: string;
    phone: string;
  };
}

interface ContactHistory {
  id: string;
  name: string;
  email?: string;
  phone: string;
  currentRelations: RelationInfo[];
  pastRelations: RelationInfo[];
}

export class GetContactsHistory {
  constructor(private contactRepository: IContactRepository) {}

  async execute(): Promise<ContactHistory[]> {
    const contacts = await this.contactRepository.findAllContacts();

    return contacts.map((contact: any) => {
      const allRelations = contact.relations || [];
      
      // Separate current and past relationships
      const currentRelations: RelationInfo[] = [];
      const pastRelations: RelationInfo[] = [];

      for (const relation of allRelations) {
        const isHistorical = 
          relation.type === RelationType.WAS_FRIEND_OF ||
          relation.type === RelationType.WAS_WORKS_WITH ||
          relation.type === RelationType.WAS_BLOCKED;

        if (isHistorical) {
          pastRelations.push(relation);
        } else {
          currentRelations.push(relation);
        }
      }

      return {
        id: contact.id,
        name: contact.name,
        email: contact.email,
        phone: contact.phone,
        currentRelations,
        pastRelations,
      };
    });
  }
}

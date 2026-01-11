                             import { Request, Response } from "express";
import { SearchContactsUseCase } from "../../core/use-cases/contacts/SearchContacts";
import { GetMutualFriendsUseCase } from "../../core/use-cases/contacts/GetMutualFriends";
import { GetContactsByDegreesUseCase } from "../../core/use-cases/contacts/GetContactsByDegrees";
import { ContactSearchNeo4jRepository } from "../../infra/repositories/ContactSearchNeo4j";

const searchRepository = new ContactSearchNeo4jRepository();

export async function searchContacts(req: Request, res: Response) {
  const useCase = new SearchContactsUseCase(searchRepository);
  const results = await useCase.execute(req.body.query);
  res.json(results);
}

export async function getMutualFriends(req: Request, res: Response) {
  const { contactId1, contactId2 } = req.params;
  const useCase = new GetMutualFriendsUseCase(searchRepository);
  const results = await useCase.execute(contactId1, contactId2);
  res.json({
    message: "Mutual friends retrieved successfully",
    count: results.length,
    data: results,
  });
}

export async function getContactsByDegrees(req: Request, res: Response) {
  const { contactId } = req.params;
  const { degrees } = req.body;
  const useCase = new GetContactsByDegreesUseCase(searchRepository);
  const results = await useCase.execute(contactId, degrees);
  res.json({
    message: `Contacts within ${degrees} degree(s) retrieved successfully`,
    count: results.length,
    data: results,
  });
}

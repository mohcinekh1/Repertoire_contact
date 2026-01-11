import { Request, Response, NextFunction } from "express";
import { GetContactsUseCase } from "../../core/use-cases/contacts/GetContacts";
import { CreateContactUseCase } from "../../core/use-cases/contacts/CreateContact";
import { GetContactsHistory } from "../../core/use-cases/contacts/GetContactsHistory";
import { UpdateContactUseCase } from "../../core/use-cases/contacts/UpdateContact";
import { DeleteContactUseCase } from "../../core/use-cases/contacts/DeleteContact";
import { ContactNeo4jRepository } from "../../infra/repositories/ContactNeo4j";
const repo = new ContactNeo4jRepository();
const getContactsUseCase = new GetContactsUseCase(repo);
const createContactUseCase = new CreateContactUseCase(repo);
const getContactsHistoryUseCase = new GetContactsHistory(repo);
const updateContactUseCase = new UpdateContactUseCase(repo);
const deleteContactUseCase = new DeleteContactUseCase(repo);

export default {
  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const { name, email, phone } = req.body;
      const contact = await createContactUseCase.execute({
        name,
        email,
        phone,
      });

      res.status(201).json(contact);
    } catch (err) {
      next(err);
    }
  },
  async getAll(_: Request, res: Response, next: NextFunction) {
    try {
      const contacts = await getContactsUseCase.execute();
      res.status(200).json(contacts);
    } catch (err) {
      next(err);
    }
  },
  async getHistory(_: Request, res: Response, next: NextFunction) {
    try {
      const history = await getContactsHistoryUseCase.execute();
      res.status(200).json(history);
    } catch (err) {
      next(err);
    }
  },
  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      console.log('📦 Updating contact body:', req.body);
      const contact = await updateContactUseCase.execute(id, req.body);
      res.status(200).json(contact);
    } catch (err) {
      next(err);
    }
  },
  async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      await deleteContactUseCase.execute(id);
      res.status(204).send();
    } catch (err) {
      next(err);
    }
  },
};

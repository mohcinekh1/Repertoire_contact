import { Request, Response } from "express";
import { CreateContactGroupUseCase } from "../../core/use-cases/groups/CreateContactGroup";
import { ContactGroupNeo4jRepository } from "../../infra/repositories/ContactGroupNeo4j";

const groupRepository = new ContactGroupNeo4jRepository();

export async function createGroup(req: Request, res: Response) {
  const { name, description, contactIds } = req.body;
  const useCase = new CreateContactGroupUseCase(groupRepository);
  const group = await useCase.execute(name, description, contactIds);
  res.status(201).json({
    message: "Contact group created successfully",
    data: group,
  });
}

export async function getGroups(req: Request, res: Response) {
  const groups = await groupRepository.findAll();
  res.json({
    message: "Contact groups retrieved successfully",
    count: groups.length,
    data: groups,
  });
}

export async function getGroupById(req: Request, res: Response) {
  const { groupId } = req.params;
  const group = await groupRepository.findById(groupId);
  if (!group) {
    return res.status(404).json({ message: "Group not found" });
  }
  res.json(group);
}

export async function updateGroup(req: Request, res: Response) {
  const { groupId } = req.params;
  const { name, description } = req.body;
  const group = await groupRepository.update(groupId, { name, description });
  res.json({
    message: "Contact group updated successfully",
    data: group,
  });
}

export async function deleteGroup(req: Request, res: Response) {
  const { groupId } = req.params;
  await groupRepository.delete(groupId);
  res.json({ message: "Contact group deleted successfully" });
}

export async function addContactToGroup(req: Request, res: Response) {
  const { groupId, contactId } = req.params;
  await groupRepository.addContactToGroup(groupId, contactId);
  res.json({ message: "Contact added to group successfully" });
}

export async function removeContactFromGroup(req: Request, res: Response) {
  const { groupId, contactId } = req.params;
  await groupRepository.removeContactFromGroup(groupId, contactId);
  res.json({ message: "Contact removed from group successfully" });
}

export async function getGroupsByContact(req: Request, res: Response) {
  const { contactId } = req.params;
  const groups = await groupRepository.getGroupsByContact(contactId);
  res.json({
    message: "Contact groups retrieved successfully",
    count: groups.length,
    data: groups,
  });
}

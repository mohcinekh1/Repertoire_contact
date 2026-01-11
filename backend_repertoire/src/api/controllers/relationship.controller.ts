import { Request, Response, NextFunction } from "express";
import { RelationshipNeo4jRepository } from "../../infra/repositories/RelationshipNeo4j";
import { AddFriend } from "../../core/use-cases/relationships/AddFriend";
import { BlockContact } from "../../core/use-cases/relationships/blockContact";
import { GetRelations } from "../../core/use-cases/relationships/getRelations";
import { AddFamilyRelation } from "../../core/use-cases/relationships/AddFamilyRelation";
import { AddWorkRelation } from "../../core/use-cases/relationships/AddWorkRelation";
import { RemoveFriend } from "../../core/use-cases/relationships/RemoveFriend";
import { RemoveWorkRelation } from "../../core/use-cases/relationships/RemoveWorkRelation";
// removed duplicate line
import { UnblockContact } from "../../core/use-cases/relationships/UnblockContact";
import { RemoveFamilyRelation } from "../../core/use-cases/relationships/RemoveFamilyRelation";
import { DeleteRelationship } from "../../core/use-cases/relationships/DeleteRelationship";

const repo = new RelationshipNeo4jRepository();
const addFriendUC = new AddFriend(repo);
const blockContactUC = new BlockContact(repo);
const getRelationsUC = new GetRelations(repo);
const addFamilyUC = new AddFamilyRelation(repo);
const addWorkUC = new AddWorkRelation(repo);
const removeFriendUC = new RemoveFriend(repo);
const removeWorkUC = new RemoveWorkRelation(repo);

const unblockContactUC = new UnblockContact(repo);
const removeFamilyUC = new RemoveFamilyRelation(repo);
const deleteRelationshipUC = new DeleteRelationship(repo);

export default {
  async deleteRelationship(req: Request, res: Response, next: NextFunction) {
    try {
      const { fromId, toId, type } = req.body;
      await deleteRelationshipUC.execute(fromId, toId, type);
      res.status(200).json({ message: "Relationship deleted successfully" });
    } catch (error) {
      next(error);
    }
  },
  async addFriend(req: Request, res: Response, next: NextFunction) {
    try {
      const { fromId, toId } = req.body;
      await addFriendUC.execute(fromId, toId);
      res.status(201).json({ message: "Friend added successfully" });
    } catch (error) {
      next(error);
    }
  },
  async blockContact(req: Request, res: Response, next: NextFunction) {
    try {
      const { fromId: blockerId, toId: blockedId } = req.body;
      await blockContactUC.execute(blockerId, blockedId);
      console.log("blocked");
      res.status(201).json({ message: "Contact blocked successfully" });
    } catch (error) {
      next(error);
    }
  },
  async getRelations(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const relations = await getRelationsUC.execute(id);
      res.status(200).json(relations);
    } catch (error) {
      next(error);
    }
  },
  async addFamilyRelation(req: Request, res: Response, next: NextFunction) {
    try {
      const { fromId, toId } = req.body;
      await addFamilyUC.execute(fromId, toId);
      res.status(201).json({ message: "Family relation added successfully" });
    } catch (error) {
      next(error);
    }
  },
  async addWorkRelation(req: Request, res: Response, next: NextFunction) {
    try {
      const { fromId, toId } = req.body;
      await addWorkUC.execute(fromId, toId);
      res.status(201).json({ message: "Work relation added successfully" });
    } catch (error) {
      next(error);
    }
  },
  async removeFriend(req: Request, res: Response, next: NextFunction) {
    try {
      const { fromId, toId } = req.body;
      await removeFriendUC.execute(fromId, toId);
      res.status(200).json({ message: "Friendship removed and converted to history" });
    } catch (error) {
      next(error);
    }
  },
  async removeWorkRelation(req: Request, res: Response, next: NextFunction) {
    try {
      const { fromId, toId } = req.body;
      await removeWorkUC.execute(fromId, toId);
      res.status(200).json({ message: "Work relationship removed and converted to history" });
    } catch (error) {
      next(error);
    }
  },
  async removeFamilyRelation(req: Request, res: Response, next: NextFunction) {
    try {
      const { fromId, toId } = req.body;
      await removeFamilyUC.execute(fromId, toId);
      res.status(200).json({ message: "Family relationship removed and converted to history" });
    } catch (error) {
      next(error);
    }
  },
  async unblockContact(req: Request, res: Response, next: NextFunction) {
    try {
      const { fromId: blockerId, toId: blockedId } = req.body;
      await unblockContactUC.execute(blockerId, blockedId);
      res.status(200).json({ message: "Contact unblocked and converted to history" });
    } catch (error) {
      next(error);
    }
  },
};

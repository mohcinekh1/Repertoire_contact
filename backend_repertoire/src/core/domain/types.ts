import { RelationType } from "../entities/Relationship";

export interface RawRelation {
  type: RelationType;
  contact: any;
}

export interface EffectiveRelation {
  type: RelationType;
  contact: any;
}

export enum RelationType {
  FRIEND_OF = "FRIEND_OF",
  WORKS_WITH = "WORKS_WITH",
  FAMILY_OF = "FAMILY_OF",
  BLOCKED = "BLOCKED",
  WAS_FRIEND_OF = "WAS_FRIEND_OF",
  WAS_WORKS_WITH = "WAS_WORKS_WITH",
  WAS_BLOCKED = "WAS_BLOCKED",
  WAS_FAMILY_OF = "WAS_FAMILY_OF",
}

export enum RelationshipStrength {
  WEAK = "weak",
  MODERATE = "moderate",
  STRONG = "strong",
}

export interface Relationship {
  fromId: string;
  toId: string;
  type: RelationType;
  createdAt?: Date;
  updatedAt?: Date;
  notes?: string;
  tags?: string[];
  strength?: RelationshipStrength;
  howWeMetDescription?: string;
  startDate?: Date;
  endDate?: Date;
}

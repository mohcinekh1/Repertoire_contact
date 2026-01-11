import { RELATION_PRIORITY } from "./relationPriority";
import { RawRelation, EffectiveRelation } from "./types";
import { RelationType } from "../entities/Relationship";

export function resolveRelations(
  relations: RawRelation[]
): EffectiveRelation[] {
  const map = new Map<string, EffectiveRelation>();

  for (const rel of relations) {
    const contactId = rel.contact.id;
    const current = map.get(contactId);

    if (!current) {
      map.set(contactId, rel);
      continue;
    }

    const currentPriority = RELATION_PRIORITY[current.type];
    const newPriority = RELATION_PRIORITY[rel.type];

    if (newPriority > currentPriority) {
      map.set(contactId, rel);
    }
  }

  return Array.from(map.values());
}

export interface ContactGroup {
  id: string;
  name: string;
  description?: string;
  type: "custom" | "system"; // system = Family, Work, etc; custom = user-created
  contactIds: string[];
  createdAt: Date;
  updatedAt: Date;
}

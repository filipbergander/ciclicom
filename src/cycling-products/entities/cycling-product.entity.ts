// Entiteten för ett cykelobjekt med fält och datatyperna
export class CyclingProduct {
  id: number;
  articleNumber: string;
  name: string
  description: string |null;
  stock: number;
  price: number;
  storageLocation: string;
  supplier: string;
  createdAt: Date;
  updatedAt: Date;
  categoryId: number | null;
  updatedById: number | null;
}

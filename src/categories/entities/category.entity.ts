import { CyclingProduct } from "../../cycling-products/entities/cycling-product.entity";

// Entiteten för en kategori med fält och datatyperna
export class Category {
    id: number;
    name: string;
    createdAt: Date;
    updatedAt: Date;
    cyclingProducts: CyclingProduct[];
}

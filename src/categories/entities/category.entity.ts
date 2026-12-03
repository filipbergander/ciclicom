import { CyclingProduct } from "../../cycling-products/entities/cycling-product.entity";

export class Category {
    id: number;
    name: string;
    createdAt: Date;
    updatedAt: Date;
    cyclingProducts: CyclingProduct[];
}

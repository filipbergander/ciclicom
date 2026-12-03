import { CyclingProduct } from "../../cycling-products/entities/cycling-product.entity";

// Entiteten för en användare med fält och datatyperna
export class User {
    id: number;
    username: string;
    email: string;
    password_hash: string;
    role: string;
    createdAt: Date;
    updatedAt: Date;
    updatedProducts: CyclingProduct[]; // Relation till cykelprodukterna
}

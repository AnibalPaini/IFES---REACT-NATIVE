export interface IProductos {
    id?:string;
    nombre: string;
    precio: number;
    descripcion?: string;
    image?: string;
    categoria?: string;
    activo: boolean;
    stock: number;
}
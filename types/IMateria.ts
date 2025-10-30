import { IProfesor } from "./IProfesor";

export interface IMateria {
    nombre: string;
    horario: string;
    profesor: IProfesor;
    descripcion?: string;
    onDesinscribirse: (nombreMateria: string) => void
}
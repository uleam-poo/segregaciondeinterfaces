import { ITrabajable } from "./ITrabajable";
import { IComible } from "./IComible";
import { IDormible } from "./IDormible";

export class Oficina {
  asignarTrabajo(trabajador: ITrabajable): void {
    trabajador.trabajar();
  }

  horaDeComer(comedor: IComible): void {
    comedor.comer();
  }

  horaDeDescanso(descansador: IDormible): void {
    descansador.dormir();
  }
}

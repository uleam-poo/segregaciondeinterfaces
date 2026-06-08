import { IWorker } from "./IWorker";

export class Oficina {
  gestionarDia(trabajador: IWorker): void {
    trabajador.trabajar();
    trabajador.comer();
    trabajador.dormir();
  }
}

import { IWorker } from "./IWorker";

export class Human implements IWorker {
  constructor(private readonly nombre: string) {}

  trabajar(): void {
    console.log(`  [${this.nombre}] está trabajando.`);
  }

  comer(): void {
    console.log(`  [${this.nombre}] está comiendo.`);
  }

  dormir(): void {
    console.log(`  [${this.nombre}] está durmiendo.`);
  }
}

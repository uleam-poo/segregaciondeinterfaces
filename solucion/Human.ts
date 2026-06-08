import { ITrabajable } from "./ITrabajable";
import { IComible } from "./IComible";
import { IDormible } from "./IDormible";

export class Human implements ITrabajable, IComible, IDormible {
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

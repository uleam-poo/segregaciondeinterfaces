import { ITrabajable } from "./ITrabajable";

/**
 * SOLUCIÓN: El robot solo implementa ITrabajable.
 * No está obligado a implementar comer() ni dormir().
 */
export class Robot implements ITrabajable {
  constructor(private readonly modelo: string) {}

  trabajar(): void {
    console.log(`  [Robot ${this.modelo}] está ensamblando piezas.`);
  }
}

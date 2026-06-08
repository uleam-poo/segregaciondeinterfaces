import { IWorker } from "./IWorker";

/**
 * PROBLEMA: El robot debe implementar comer() y dormir()
 * aunque no tiene sentido para él. Se viola ISP.
 */
export class Robot implements IWorker {
  constructor(private readonly modelo: string) {}

  trabajar(): void {
    console.log(`  [Robot ${this.modelo}] está ensamblando piezas.`);
  }

  comer(): void {
    // Implementación vacía o excepción: el robot no come
    console.log(`  [Robot ${this.modelo}] NO puede comer (método forzado por IWorker).`);
  }

  dormir(): void {
    // Implementación vacía o excepción: el robot no duerme
    console.log(`  [Robot ${this.modelo}] NO puede dormir (método forzado por IWorker).`);
  }
}

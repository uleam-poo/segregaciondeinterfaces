/**
 * PROBLEMA: Interfaz "gorda" que obliga a implementar métodos
 * que no todos los trabajadores necesitan o pueden ejecutar.
 */
export interface IWorker {
  trabajar(): void;
  comer(): void;
  dormir(): void;
}

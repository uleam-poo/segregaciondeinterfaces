# Principio de Segregación de Interfaces (ISP)

Ejemplo educativo en **TypeScript** que demuestra el **Principio de Segregación de Interfaces** (Interface Segregation Principle), la letra **I** del acrónimo **SOLID**.

La aplicación es de consola y compara un diseño incorrecto (interfaz demasiado grande) con un diseño correcto (interfaces pequeñas y específicas).

## ¿Qué es el ISP?

El Principio de Segregación de Interfaces establece que:

> **Ningún cliente debe verse obligado a depender de métodos que no utiliza.**

En la práctica, esto significa dividir interfaces grandes en interfaces más pequeñas y cohesivas. Cada clase implementa solo las interfaces que realmente necesita, evitando métodos vacíos, excepciones artificiales o implementaciones sin sentido.

## Contexto del ejemplo

El escenario modela una **oficina** con dos tipos de trabajadores:

| Trabajador | Puede trabajar | Puede comer | Puede dormir |
|------------|----------------|-------------|--------------|
| Humano     | Sí             | Sí          | Sí           |
| Robot      | Sí             | No          | No           |

Un humano realiza las tres actividades durante su jornada. Un robot solo trabaja; no come ni duerme.

## Estructura del proyecto

```
9interfacesegregation/
├── index.ts                 # Punto de entrada: demuestra problema y solución
├── package.json
├── tsconfig.json
├── problema/                # Diseño que viola ISP
│   ├── IWorker.ts           # Interfaz "gorda" con trabajar, comer y dormir
│   ├── Human.ts
│   ├── Robot.ts             # Obligado a implementar métodos que no usa
│   └── Oficina.ts
└── solucion/                # Diseño que aplica ISP correctamente
    ├── ITrabajable.ts       # Solo el método trabajar()
    ├── IComible.ts          # Solo el método comer()
    ├── IDormible.ts         # Solo el método dormir()
    ├── Human.ts             # Implementa las tres interfaces
    ├── Robot.ts             # Implementa solo ITrabajable
    └── Oficina.ts           # Usa la interfaz específica según la necesidad
```

## El problema (`problema/`)

La interfaz `IWorker` agrupa tres responsabilidades en un solo contrato:

```typescript
export interface IWorker {
  trabajar(): void;
  comer(): void;
  dormir(): void;
}
```

La clase `Human` implementa los tres métodos sin inconveniente. Sin embargo, la clase `Robot` también debe implementar `comer()` y `dormir()` aunque no tenga sentido para un robot. Esto genera:

- **Implementaciones forzadas** con mensajes de error o métodos vacíos.
- **Acoplamiento innecesario** entre el robot y capacidades que no posee.
- **Violación del ISP**, porque el robot depende de una interfaz más grande de lo que necesita.

La clase `Oficina` llama siempre a los tres métodos sobre cualquier `IWorker`, sin distinguir el tipo real de trabajador.

## La solución (`solucion/`)

Se segregan las responsabilidades en interfaces independientes:

- `ITrabajable` → `trabajar()`
- `IComible` → `comer()`
- `IDormible` → `dormir()`

Con este diseño:

- `Human` implementa `ITrabajable`, `IComible` e `IDormible`.
- `Robot` implementa únicamente `ITrabajable`.
- `Oficina` recibe la interfaz concreta que necesita en cada operación:
  - `asignarTrabajo(trabajador: ITrabajable)`
  - `horaDeComer(comedor: IComible)`
  - `horaDeDescanso(descansador: IDormible)`

Así, cada clase y cada método del cliente depende solo de lo que realmente utiliza.

## Requisitos

- [Node.js](https://nodejs.org/) (v16 o superior recomendado)
- npm

## Instalación y ejecución

```bash
npm install
npm start
```

El script `start` ejecuta la aplicación con **ts-node**, interpretando TypeScript directamente sin generar archivos `.js`. Esto se configura en `tsconfig.json` con la opción `"noEmit": true`.

## Salida esperada

Al ejecutar `npm start`, la consola muestra dos secciones:

1. **Problema**: el robot ejecuta `comer()` y `dormir()` de forma artificial porque `IWorker` lo exige.
2. **Solución**: el robot solo ejecuta `trabajar()`, mientras el humano puede usar las tres interfaces por separado.

## Tecnologías utilizadas

| Herramienta  | Uso                                      |
|--------------|------------------------------------------|
| TypeScript   | Lenguaje del proyecto                    |
| ts-node      | Ejecución directa de archivos `.ts`      |
| Node.js      | Entorno de ejecución de consola          |

## Referencias

- [SOLID Principles](https://en.wikipedia.org/wiki/SOLID) — Wikipedia
- Interface Segregation Principle — parte del conjunto de principios SOLID para diseño orientado a objetos

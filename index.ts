import { Human as HumanMal } from "./problema/Human";
import { Robot as RobotMal } from "./problema/Robot";
import { Oficina as OficinaMal } from "./problema/Oficina";

import { Human as HumanBien } from "./solucion/Human";
import { Robot as RobotBien } from "./solucion/Robot";
import { Oficina as OficinaBien } from "./solucion/Oficina";

console.log("=".repeat(60));
console.log("PRINCIPIO DE SEGREGACIÓN DE INTERFACES (ISP) - SOLID");
console.log("=".repeat(60));

// --- DEMOSTRACIÓN DEL PROBLEMA ---
console.log("\n--- PROBLEMA: Interfaz IWorker demasiado grande ---\n");
console.log("IWorker obliga a implementar trabajar(), comer() y dormir().");
console.log("El Robot no come ni duerme, pero debe implementar esos métodos.\n");

const oficinaMal = new OficinaMal();
const humanoMal = new HumanMal("Ana");
const robotMal = new RobotMal("RX-7");

console.log("Gestión del día para un humano:");
oficinaMal.gestionarDia(humanoMal);

console.log("\nGestión del día para un robot (métodos innecesarios):");
oficinaMal.gestionarDia(robotMal);

// --- DEMOSTRACIÓN DE LA SOLUCIÓN ---
console.log("\n" + "-".repeat(60));
console.log("\n--- SOLUCIÓN: Interfaces segregadas ---\n");
console.log("ITrabajable, IComible e IDormible son interfaces pequeñas.");
console.log("Cada clase implementa solo lo que realmente necesita.\n");

const oficinaBien = new OficinaBien();
const humanoBien = new HumanBien("Carlos");
const robotBien = new RobotBien("TX-9");

console.log("Asignar trabajo al humano:");
oficinaBien.asignarTrabajo(humanoBien);
oficinaBien.horaDeComer(humanoBien);
oficinaBien.horaDeDescanso(humanoBien);

console.log("\nAsignar trabajo al robot (solo trabajar, sin métodos forzados):");
oficinaBien.asignarTrabajo(robotBien);

console.log("\n" + "=".repeat(60));
console.log("ISP: Los clientes no deben depender de interfaces que no usan.");
console.log("=".repeat(60));

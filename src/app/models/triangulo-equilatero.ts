import { TrianguloEscaleno } from "./triangulo-escaleno";

export class TrianguloEquilatero extends TrianguloEscaleno {

    constructor(ladoA: number) {
        // en un triangulo equilatero los tres lados son iguales.

        super(ladoA, ladoA, ladoA);
    }
}
import { FiguraGeometrica } from "./figura-geometrica";
export class Circulo extends FiguraGeometrica {
    private radio: number;

    constructor(radio: number) {
        super('Circulo');
        this.radio = radio;
    }
    // claculamos el perimetro del circulo.
    public override calcularPerimetro(): number {
        return 2 * Math.PI * this.radio;
    }
}

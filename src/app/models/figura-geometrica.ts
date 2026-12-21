export abstract class FiguraGeometrica {

    private nombre: string;
    constructor(nombre: string) {
        this.nombre = nombre;
    }
    //Cada figura debe implementar su propio calculo.
    public abstract calcularPerimetro(): number;

}
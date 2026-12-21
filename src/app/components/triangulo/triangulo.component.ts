
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonImg,
  IonInput,
  IonButton,
  IonText,
  IonItem
} from '@ionic/angular';

import { TrianguloEscaleno } from '../../models/triangulo-escaleno';

@Component({
  selector: 'app-triangulo',
  templateUrl: './triangulo.component.html',
  styleUrls: ['./triangulo.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonImg,
    IonInput,
    IonButton,
    IonText,
    IonItem
  ],
})
export class TrianguloComponent {

  ladoA: number | null = null;
  ladoB: number | null = null;
  ladoC: number | null = null;
  perimetro: number | null = null;
  mensajeError: string = '';

  // Calculamos el perímetro del triángulo.
  public calcularPerimetro(): void {

    this.perimetro = null;
    this.mensajeError = '';

    if (
      this.ladoA === null ||
      this.ladoB === null ||
      this.ladoC === null ||
      !Number.isFinite(this.ladoA) ||
      !Number.isFinite(this.ladoB) ||
      !Number.isFinite(this.ladoC) ||
      this.ladoA <= 0 ||
      this.ladoB <= 0 ||
      this.ladoC <= 0
    ) {
      this.mensajeError = 'Ingrese los tres lados mayores que cero.';
      return;
    }

    // Comprobamos que las medidas formen un triángulo.
    if (
      this.ladoA + this.ladoB <= this.ladoC ||
      this.ladoA + this.ladoC <= this.ladoB ||
      this.ladoB + this.ladoC <= this.ladoA
    ) {
      this.mensajeError = 'Las medidas no forman un triángulo válido.';
      return;
    }

    // Comprobamos que los tres lados sean diferentes.
    if (
      this.ladoA === this.ladoB ||
      this.ladoA === this.ladoC ||
      this.ladoB === this.ladoC
    ) {
      this.mensajeError = 'Los tres lados deben ser diferentes.';
      return;
    }

    const triangulo = new TrianguloEscaleno(
      this.ladoA,
      this.ladoB,
      this.ladoC
    );

    this.perimetro = triangulo.calcularPerimetro();
  }

}

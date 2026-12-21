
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

import { Circulo } from '../../models/circulo';

@Component({
  selector: 'app-circulo',
  templateUrl: './circulo.component.html',
  styleUrls: ['./circulo.component.scss'],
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
export class CirculoComponent {

  radio: number | null = null;
  perimetro: number | null = null;
  mensajeError: string = '';

  // Calculamos el perímetro utilizando la clase Circulo.
  public calcularPerimetro(): void {

    this.perimetro = null;
    this.mensajeError = '';

    if (this.radio === null || !Number.isFinite(this.radio) || this.radio <= 0) {
      this.mensajeError = 'Ingrese un radio mayor que cero.';
      return;
    }

    const circulo = new Circulo(this.radio);
    this.perimetro = circulo.calcularPerimetro();
  }

}

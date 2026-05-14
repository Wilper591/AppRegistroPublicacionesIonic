import { Component, OnInit } from '@angular/core';
import {
  IonList,
  IonItem,
  IonButton,
  IonInput,
  IonText,
} from '@ionic/angular/standalone';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CamaraComponent } from '../camara/camara.component';
import { PublicacionService } from 'src/app/servicios/publicacion.service';
import { Publicacion } from 'src/app/modelo/publicacion';

@Component({
  selector: 'app-publicacion-form',
  templateUrl: './publicacion-form.component.html',
  styleUrls: ['./publicacion-form.component.scss'],
  standalone: true,
  imports: [
    IonText,
    IonInput,
    IonButton,
    IonItem,
    IonList,
    CamaraComponent,
    CommonModule,
    FormsModule,
  ],
})
export class PublicacionFormComponent implements OnInit {
  tituloStr: string = '';
  descripcionStr: string = '';
  fotoTemporal: string = '';
  limpiarCamara: boolean = false;

  constructor(private pubService: PublicacionService) {}

  onFotoTomada(path: string) {
    this.fotoTemporal = path;
    this.limpiarCamara  = false;
  }

  ngOnInit() {}

  async onAgregar() {
    const nuevaPublicacion: Publicacion = {
      titulo: this.tituloStr,
      descripcion: this.descripcionStr,
      fecha: new Date(),
      imagen: this.fotoTemporal,
    };

    await this.pubService.agregarPublicacion(nuevaPublicacion);

    this.tituloStr = '';
    this.descripcionStr = '';
    this.fotoTemporal = '';
    this.limpiarCamara = true;
  }
}

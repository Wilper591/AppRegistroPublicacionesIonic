import { Component, OnInit } from '@angular/core';
import {
  IonImg,
  IonItem,
  IonButton,
  IonIcon,
  IonList, 
  IonText, 
  IonNote } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { trashOutline } from 'ionicons/icons';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AlertController } from '@ionic/angular';
import { Publicacion } from 'src/app/modelo/publicacion';
import { PublicacionService } from 'src/app/servicios/publicacion.service';

@Component({
  selector: 'app-publicacion-list',
  templateUrl: './publicacion-list.component.html',
  styleUrls: ['./publicacion-list.component.scss'],
  standalone: true,
  imports: [
    IonNote, 
    IonText, 
    IonIcon,
    IonImg,
    IonItem,
    IonButton,
    IonList,
    CommonModule,
    FormsModule,
  ],
})
export class PublicacionListComponent implements OnInit {
  publicaciones: Publicacion[] = [];

  constructor(
    private pubService: PublicacionService,
    private alertController: AlertController,
  ) {
    addIcons({
      trashOutline,
    });
  }

  ngOnInit() {
    this.pubService.publicaciones$.subscribe((data) => {
      this.publicaciones = data;
    });
  }

  async confirmarEliminacion(id: number) {
    const alert = await this.alertController.create({
      header: 'Confirmar eliminación',
      message: '¿Estás seguro de que deseas borrar esta publicación?',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Eliminar',
          handler: () => {
            this.pubService.eliminarPublicacion(id);
          },
        },
      ],
    });
    await alert.present();
  }
}

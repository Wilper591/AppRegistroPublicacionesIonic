import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import {
  IonImg,
  IonButton,
  IonItem,
  IonIcon,
  IonText,
} from '@ionic/angular/standalone';
import { Camera, CameraResultType } from '@capacitor/camera';
import { CommonModule } from '@angular/common';
import { addIcons } from 'ionicons';
import { camera } from 'ionicons/icons';

@Component({
  selector: 'app-camara',
  templateUrl: './camara.component.html',
  styleUrls: ['./camara.component.scss'],
  standalone: true,
  imports: [IonText, IonItem, IonButton, IonImg, CommonModule, IonIcon],
})
export class CamaraComponent implements OnInit {
  fotoActual: string | undefined;

  @Output() fotoCapturada = new EventEmitter<string>();
  @Input() set reset(valor: boolean) {
    if (valor) {
      this.fotoActual = undefined;
    }
  }
  
  constructor() {
    addIcons({
      camera: camera,
    });
  }

  ngOnInit() {}

  async tomarFoto() {
    const image = await Camera.getPhoto({
      quality: 90,
      allowEditing: false,
      resultType: CameraResultType.Uri,
    });

    if (image.webPath) {
      this.fotoActual = image.webPath;
      this.fotoCapturada.emit(this.fotoActual);
    }
  }
}

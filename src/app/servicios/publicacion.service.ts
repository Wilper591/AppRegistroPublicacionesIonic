import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Publicacion } from '../modelo/publicacion';
import { DatabaseService } from './database.service';
import { Preferences } from '@capacitor/preferences';
import { Capacitor } from '@capacitor/core';

@Injectable({
  providedIn: 'root',
})
export class PublicacionService {
  private _publicaciones = new BehaviorSubject<Publicacion[]>([]);
  public publicaciones$ = this._publicaciones.asObservable();

  /* Variable que inyecta datos par ver en formato WEB */
  public publicaciones_testing_web: Publicacion[] = [
    {
      id: 1,
      titulo: 'Venta de Monitor Gamer',
      descripcion:
        'Monitor curvo de 27 pulgadas, 144Hz, un año de uso. Sin detalles estéticos.',
      fecha: new Date('2024-05-10T14:30:00'),
      imagen: 'https://picsum.photos/id/1/400/300',
    },
    {
      id: 2,
      titulo: 'Adopción Responsable',
      descripcion:
        'Se busca hogar para perrito rescatado de 3 meses. Es juguetón y tiene su primera vacuna.',
      fecha: new Date('2024-05-12T09:15:00'),
      imagen: 'https://picsum.photos/id/237/400/300',
    },
    {
      id: 3,
      titulo: 'Clases de Guitarra',
      descripcion:
        'Aprende desde cero: teoría, acordes y tus canciones favoritas. Primera clase gratis.',
      fecha: new Date(),
      imagen: 'https://picsum.photos/id/1082/400/300',
    },
    {
      id: 4,
      titulo: 'Servicio de Jardinería',
      descripcion:
        'Poda de árboles, mantención de césped y cuidado de plantas de interior. Precios económicos.',
      fecha: new Date('2024-04-20T18:00:00'),
      imagen: 'https://picsum.photos/id/152/400/300',
    },
  ];
  
  constructor(private dbService: DatabaseService) {
    /* En caso de abrir la aplicación en plataforma web, mostrara las publicaciones de muestra */
    if (Capacitor.getPlatform() === 'web') {
      this._publicaciones.next(this.publicaciones_testing_web);
    } else {
      this.inicializar();
    }
  }

  private async inicializar() {
    await this.dbService.inicializarTablas();
    await this.cargarDatos();
  }

  async cargarDatos() {
    try {
      const datos = await this.dbService.obtenerPublicaciones();

      const publicacionesMapeadas: Publicacion[] = datos.map((p: any) => ({
        ...p,
        fecha: new Date(p.fecha),
      }));

      this._publicaciones.next(publicacionesMapeadas);

      await Preferences.set({
        key: 'ultima_actualizacion',
        value: new Date().toISOString(),
      });
    } catch (error) {
      console.error('Error cargando datos:', error);
    }
  }

  async agregarPublicacion(p: Publicacion) {
    await this.dbService.insertarPublicacion(
      p.titulo,
      p.descripcion,
      p.fecha.toISOString(),
      p.imagen || '',
    );
    await this.cargarDatos();
  }

  async eliminarPublicacion(id: number) {
    await this.dbService.eliminarPublicacion(id);
    await this.cargarDatos();
  }
}

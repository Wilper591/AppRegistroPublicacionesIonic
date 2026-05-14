import { Injectable } from '@angular/core';
import { CapacitorSQLite, SQLiteConnection, SQLiteDBConnection } from '@capacitor-community/sqlite';
import { Capacitor } from '@capacitor/core';

@Injectable({
  providedIn: 'root'
})
export class DatabaseService {
  private sqlite: SQLiteConnection = new SQLiteConnection(CapacitorSQLite);
  private db!: SQLiteDBConnection;
  private platform: string = Capacitor.getPlatform();

  constructor() {}

  async inicializarTablas() {
    if (this.platform !== 'android') return;

    this.db = await this.sqlite.createConnection('avisos_db', false, 'no-encryption', 1, false);
    await this.db.open();

    const schema = `
      CREATE TABLE IF NOT EXISTS publicaciones (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        titulo TEXT NOT NULL,
        descripcion TEXT NOT NULL,
        fecha TEXT NOT NULL,
        imagen TEXT
      );
    `;
    await this.db.execute(schema);
  }

  async obtenerPublicaciones() {
    if (this.platform !== 'android') return [];
    const res = await this.db.query('SELECT * FROM publicaciones ORDER BY id DESC');
    return res.values || [];
  }

  async insertarPublicacion(titulo: string, desc: string, fecha: string, imagen: string) {
    if (this.platform !== 'android') return;
    const sql = 'INSERT INTO publicaciones (titulo, descripcion, fecha, imagen) VALUES (?, ?, ?, ?)';
    await this.db.run(sql, [titulo, desc, fecha, imagen]);
  }

  async eliminarPublicacion(id: number) {
    if (this.platform !== 'android') return;
    const sql = 'DELETE FROM publicaciones WHERE id = ?';
    await this.db.run(sql, [id]);
  }
}
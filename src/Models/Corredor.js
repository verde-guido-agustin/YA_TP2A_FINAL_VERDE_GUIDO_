export default class Corredor {
  constructor(id, latitud, longitud) {
    this.id = id;
    this.latitud = latitud;
    this.longitud = longitud;
  }

  toJSON() {
    return {
      id: this.id,
      latitud: this.latitud,
      longitud: this.longitud
    };
  }
}
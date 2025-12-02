export default class CorredoresDAO {
  constructor() {
    this.corredores = new Map();
  }

  guardar(corredor) {
    this.corredores.set(corredor.id, corredor);
    return corredor;
  }

  obtenerTodos() {
    return Array.from(this.corredores.values());
  }

  buscarPorId(id) {
    return this.corredores.get(id);
  }

  existe(id) {
    return this.corredores.has(id);
  }

  actualizar(corredor) {
    if (!this.existe(corredor.id)) {
      return null;
    }
    this.corredores.set(corredor.id, corredor);
    return corredor;
  }
}

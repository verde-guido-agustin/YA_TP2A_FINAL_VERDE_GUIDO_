import Corredor from '../Models/Corredor.js';
import CorredorValidator from '../Validaciones/ValidarCorredor.js';

export default class RegistrarCorredorUseCase {
  constructor(corredoresDAO, alertaService) {
    this.corredoresDAO = corredoresDAO;
    this.alertaService = alertaService;
    this.validator = new CorredorValidator();
  }

  ejecutar(data) {
    const validacion = this.validator.validar(data);
    if (!validacion.valido) {
      const error = new Error(validacion.errores);
      error.name = 'Error en la validacion';
      throw error;
    }

    const corredor = new Corredor(data.id, data.latitud, data.longitud);

    this.corredoresDAO.guardar(corredor);

    const todosLosCorredores = this.corredoresDAO.obtenerTodos();

    const alertas = this.alertaService.detectarProximidad(corredor, todosLosCorredores);

    return {
      corredor: corredor.toJSON(),
      alertas
    };
  }
}
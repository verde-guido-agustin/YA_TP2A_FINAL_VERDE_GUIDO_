import CorredoresDAO from '../Dao/Dao.js';
import DistanciaService from '../service/DistanciaService.js';
import AlertaService from '../service/AlertaService.js';
import RegistrarCorredor from '../CasosDeUso/RegistrarCorredor.js';

const corredoresDAO = new CorredoresDAO();
const distanciaService = new DistanciaService();
const alertaService = new AlertaService(distanciaService);

class Controller {
  registrarCorredor = async (req, res) => {
    try {
      const data = req.body;
      const registrarCorredorUseCase = new RegistrarCorredor(corredoresDAO, alertaService);
      const resultado = registrarCorredorUseCase.ejecutar(data);

      return res.status(201).json({
        mensaje: 'Corredor registrado',
        corredor: resultado.corredor,
        alertas: resultado.alertas
      });

    } catch (error) {
      if (error.name === 'Error de validacion') {
        return res.status(400).json({
          errorMsg: error.message
        });
      }

      return res.status(500).json({
        errorMsg: 'Error del servidor'
      });
    }
  };
}

export default Controller;

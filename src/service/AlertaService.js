export default class AlertaService {
  constructor(distanciaService) {
    this.distanciaService = distanciaService;
    this.DISTANCIA_MINIMA = 50;
  }

  detectarProximidad(corredor, todosLosCorredores) {
    const alertas = [];

    for (const otroCorredor of todosLosCorredores) {
      if (otroCorredor.id === corredor.id) {
        continue;
      }

      const distancia = this.distanciaService.calcularDistancia(
        corredor.latitud,
        corredor.longitud,
        otroCorredor.latitud,
        otroCorredor.longitud
      );

      if (distancia < this.DISTANCIA_MINIMA) {
        alertas.push({
          id: otroCorredor.id,
          distancia: Math.round(distancia * 100) / 100,
          mensaje:  `Corredor ${otroCorredor.id} está a ${Math.round(distancia)} metros`
        });
      }
    }

    return alertas;
  }
}
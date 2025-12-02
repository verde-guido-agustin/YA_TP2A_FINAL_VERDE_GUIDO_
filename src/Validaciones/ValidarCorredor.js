export default class ValidarCorredor {
  validar(data) {
    const errores = [];

    if (!data.id) {
      errores.push('El campo id es requerido');
    }

    if (data.latitud === undefined || data.latitud === null) {
      errores.push('El campo latitud es requerido');
    }

    if (data.longitud === undefined || data.longitud === null) {
      errores.push('El campo longitud es requerido');
    }

    if (errores.length > 0) {
      return { valido: false, errores };
    }

    const regexId = /^[A-Za-z0-9]{6}$/;
    if (!regexId.test(data.id)) {
      errores.push('El id debe contener exactamente 6 caracteres alfanuméricos');
    }

    if (typeof data.latitud !== 'number' || isNaN(data.latitud)) {
      errores.push('La latitud debe ser un valor numérico');
    } else {
      if (data.latitud < -90 || data.latitud > 90) {
        errores.push('La latitud debe estar entre -90 y 90');
      }
    }

    if (typeof data.longitud !== 'number' || isNaN(data.longitud)) {
      errores.push('La longitud debe ser un valor numérico');
    } else {
      if (data.longitud < -180 || data.longitud > 180) {
        errores.push('La longitud debe estar entre -180 y 180');
      }
    }

    return {
      valido: errores.length === 0,
      errores
    };
  }
}
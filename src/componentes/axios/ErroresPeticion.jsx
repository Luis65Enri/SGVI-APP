const { mostraAlertaError } = require("../alerts/sweetAlert");

exports.ErroresPeticion = (error)=>{
    if (error.response) {
      const status = error.response.status;
      if (status === 404) {
        console.log(error.response);
        mostraAlertaError("Error 404: " + error.response.data.mensaje)
      } else if (status === 400) {
        console.log(error.response);
        mostraAlertaError("Error 404: " + error.response.data.mensaje)
      } else if (status === 500) {
        console.log(error.response)
        mostraAlertaError('Error 500: Error del servidor' + error.response.error)
      } else {
        mostraAlertaError(`Error ${status}: ${error.response.data.message}`)
      }
    } else {
        console.log(error);
        mostraAlertaError('Error de red o servidor no disponible')
    }
}
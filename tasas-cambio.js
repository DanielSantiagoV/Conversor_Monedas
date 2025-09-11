// Tasas de cambio aproximadas (en un proyecto real, estas vendrían de una API)
// Fecha: Diciembre 2024
const TASAS_CAMBIO = {
    COP: {
        USD: 0.00025,  // 1 COP = 0.00025 USD (aproximadamente 4000 COP = 1 USD)
        EUR: 0.00023   // 1 COP = 0.00023 EUR (aproximadamente 4300 COP = 1 EUR)
    },
    USD: {
        COP: 4000,     // 1 USD = 4000 COP
        EUR: 0.92      // 1 USD = 0.92 EUR
    },
    EUR: {
        COP: 4300,     // 1 EUR = 4300 COP
        USD: 1.09      // 1 EUR = 1.09 USD
    }
};

// Función para obtener la tasa de cambio
function obtenerTasaCambio(desde, hacia) {
    if (TASAS_CAMBIO[desde] && TASAS_CAMBIO[desde][hacia]) {
        return TASAS_CAMBIO[desde][hacia];
    }
    return null;
}

// Función para obtener todas las monedas disponibles
function obtenerMonedasDisponibles() {
    return Object.keys(TASAS_CAMBIO);
}

module.exports = {
    obtenerTasaCambio,
    obtenerMonedasDisponibles,
    TASAS_CAMBIO
};

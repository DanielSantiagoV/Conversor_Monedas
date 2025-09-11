// Importar las librerías necesarias
const currency = require('currency.js');
const readlineSync = require('readline-sync');
const { obtenerTasaCambio, obtenerMonedasDisponibles } = require('./tasas-cambio');

// Array para guardar el historial de conversiones
let historial = [];

// Función para mostrar el menú principal
function mostrarMenu() {
    console.log('\n' + '='.repeat(50));
    console.log('🪙 CONVERSOR DE MONEDAS - Node.js');
    console.log('='.repeat(50));
    console.log('1. 💱 Convertir monedas');
    console.log('2. ➕➖ Operaciones con valores monetarios');
    console.log('3. 📋 Ver historial de conversiones');
    console.log('4. ❌ Salir');
    console.log('='.repeat(50));
}

// Función para convertir monedas
function convertirMonedas() {
    console.log('\n🔄 CONVERSIÓN DE MONEDAS');
    console.log('-'.repeat(30));
    
    // Mostrar monedas disponibles
    const monedas = obtenerMonedasDisponibles();
    console.log('Monedas disponibles:', monedas.join(', '));
    
    // Solicitar datos al usuario
    const cantidad = readlineSync.questionFloat('Ingresa la cantidad a convertir: ');
    const monedaOrigen = readlineSync.question('Moneda origen (COP/USD/EUR): ').toUpperCase();
    const monedaDestino = readlineSync.question('Moneda destino (COP/USD/EUR): ').toUpperCase();
    
    // Validar que las monedas sean válidas
    if (!monedas.includes(monedaOrigen) || !monedas.includes(monedaDestino)) {
        console.log('❌ Error: Moneda no válida');
        return;
    }
    
    // Obtener tasa de cambio
    const tasa = obtenerTasaCambio(monedaOrigen, monedaDestino);
    
    if (tasa === null) {
        console.log('❌ Error: No se pudo obtener la tasa de cambio');
        return;
    }
    
    // Realizar conversión usando currency.js
    const cantidadOriginal = currency(cantidad);
    const cantidadConvertida = cantidadOriginal.multiply(tasa);
    
    // Mostrar resultado
    console.log('\n✅ RESULTADO:');
    console.log(`${cantidadOriginal.format()} ${monedaOrigen} = ${cantidadConvertida.format()} ${monedaDestino}`);
    console.log(`Tasa de cambio: 1 ${monedaOrigen} = ${tasa} ${monedaDestino}`);
    
    // Guardar en historial
    const conversion = {
        fecha: new Date().toLocaleString(),
        cantidad: cantidadOriginal.format(),
        monedaOrigen,
        monedaDestino,
        resultado: cantidadConvertida.format(),
        tasa
    };
    historial.push(conversion);
}

// Función para operaciones aritméticas
function operacionesMonetarias() {
    console.log('\n🧮 OPERACIONES CON VALORES MONETARIOS');
    console.log('-'.repeat(40));
    
    const monedas = obtenerMonedasDisponibles();
    console.log('Monedas disponibles:', monedas.join(', '));
    
    const moneda = readlineSync.question('Selecciona la moneda (COP/USD/EUR): ').toUpperCase();
    
    if (!monedas.includes(moneda)) {
        console.log('❌ Error: Moneda no válida');
        return;
    }
    
    console.log('\nOperaciones disponibles:');
    console.log('1. Suma');
    console.log('2. Resta');
    console.log('3. Multiplicación');
    console.log('4. División');
    
    const operacion = readlineSync.questionInt('Selecciona operación (1-4): ');
    
    if (operacion < 1 || operacion > 4) {
        console.log('❌ Error: Operación no válida');
        return;
    }
    
    const valor1 = readlineSync.questionFloat('Primer valor: ');
    const valor2 = readlineSync.questionFloat('Segundo valor: ');
    
    // Usar currency.js para operaciones precisas
    const num1 = currency(valor1);
    const num2 = currency(valor2);
    let resultado;
    let simbolo;
    
    switch (operacion) {
        case 1:
            resultado = num1.add(num2);
            simbolo = '+';
            break;
        case 2:
            resultado = num1.subtract(num2);
            simbolo = '-';
            break;
        case 3:
            resultado = num1.multiply(num2);
            simbolo = '×';
            break;
        case 4:
            if (num2.value === 0) {
                console.log('❌ Error: No se puede dividir por cero');
                return;
            }
            resultado = num1.divide(num2);
            simbolo = '÷';
            break;
    }
    
    console.log('\n✅ RESULTADO:');
    console.log(`${num1.format()} ${simbolo} ${num2.format()} = ${resultado.format()} ${moneda}`);
}

// Función para mostrar historial
function mostrarHistorial() {
    console.log('\n📋 HISTORIAL DE CONVERSIONES');
    console.log('-'.repeat(50));
    
    if (historial.length === 0) {
        console.log('No hay conversiones en el historial.');
        return;
    }
    
    historial.forEach((conversion, index) => {
        console.log(`${index + 1}. ${conversion.fecha}`);
        console.log(`   ${conversion.cantidad} ${conversion.monedaOrigen} → ${conversion.resultado} ${conversion.monedaDestino}`);
        console.log(`   Tasa: 1 ${conversion.monedaOrigen} = ${conversion.tasa} ${conversion.monedaDestino}`);
        console.log('');
    });
}

// Función principal
function main() {
    console.log('¡Bienvenido al Conversor de Monedas! 🪙');
    console.log('Esta aplicación te ayuda a convertir monedas y realizar operaciones monetarias.');
    
    let continuar = true;
    
    while (continuar) {
        mostrarMenu();
        const opcion = readlineSync.questionInt('Selecciona una opción (1-4): ');
        
        switch (opcion) {
            case 1:
                convertirMonedas();
                break;
            case 2:
                operacionesMonetarias();
                break;
            case 3:
                mostrarHistorial();
                break;
            case 4:
                console.log('\n👋 ¡Gracias por usar el Conversor de Monedas!');
                continuar = false;
                break;
            default:
                console.log('❌ Opción no válida. Por favor, selecciona 1-4.');
        }
        
        if (continuar) {
            readlineSync.question('\nPresiona Enter para continuar...');
        }
    }
}

// Ejecutar la aplicación
main();

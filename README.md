# 🪙 Conversor de Monedas - Node.js
<p align="center"> 
  <img src="https://cdn3.emoji.gg/emojis/93659-pepemoneyrain.gif" width="200"/> 
</p>

<p align="center"> 
  <img src="https://img.shields.io/badge/Node.js-18+-339933?style=for-the-badge&logo=node.js&logoColor=white" alt="Node.js">
  <img src="https://img.shields.io/badge/currency.js-2.0.4-green?style=for-the-badge&logo=javascript&logoColor=white" alt="currency.js">
  <img src="https://img.shields.io/badge/readline--sync-1.4.10-blue?style=for-the-badge&logo=terminal&logoColor=white" alt="readline-sync">
  <img src="https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge" alt="MIT License">
  <img src="https://img.shields.io/badge/Status-Completed-green?style=for-the-badge" alt="Completed">
  <img src="https://img.shields.io/badge/Version-1.0-blue?style=for-the-badge" alt="Version">
</p>

> 🪙 Conversor de Monedas es una aplicación de consola desarrollada con Node.js que permite convertir monedas y realizar operaciones aritméticas con valores monetarios. 💻 Este proyecto demuestra el uso de librerías NPM como currency.js para manejo preciso de valores monetarios y readline-sync para interfaces interactivas. 📚 Conversión entre COP, USD y EUR, operaciones aritméticas y historial de conversiones todo en una aplicación sencilla pero funcional
>
> Link Video: https://youtu.be/Pfj-YjguWik

---

## 📑 Tabla de Contenidos

| Sección | Descripción |
|---------|-------------|
| [🎯 Características](#-características) | Funcionalidades principales de la aplicación |
| [📋 Descripción del Problema](#-descripción-del-problema) | Problemática que resuelve la aplicación |
| [📁 Estructura de Archivos](#-estructura-de-archivos) | Organización del proyecto |
| [🛠️ Librerías Utilizadas](#️-librerías-utilizadas-con-links-oficiales) | Detalles de las dependencias NPM |
| [🔧 Explicación Detallada de la Implementación](#-explicación-detallada-de-la-implementación) | Arquitectura y código del sistema |
| [📊 Ejemplos de Uso Completos](#-ejemplos-de-uso-completos) | Casos de uso prácticos |
| [🚀 Instrucciones de Instalación y Uso](#-instrucciones-claras-de-instalación-y-uso) | Guía completa de instalación |
| [🛠️ Solución de Problemas](#️-solución-de-problemas-comunes) | Troubleshooting y errores comunes |
| [🔮 Posibles Mejoras Futuras](#-posibles-mejoras-futuras) | Roadmap del proyecto |
| [🎓 Aprendizajes del Proyecto](#-aprendizajes-del-proyecto) | Conceptos demostrados |

---

## 🎯 Características

- **💱 Conversión de monedas**: Convierte entre COP, USD y EUR con precisión
- **🧮 Operaciones aritméticas**: Suma, resta, multiplicación y división con valores monetarios
- **📋 Historial de conversiones**: Guarda y muestra todas las conversiones realizadas
- **🎮 Interfaz amigable**: Menú interactivo fácil de usar
- **⚡ Precisión matemática**: Usa currency.js para evitar errores de redondeo
- **🔒 Validaciones robustas**: Sistema de verificación de entradas y resultados
- **📊 Trazabilidad completa**: Historial para auditoría y verificación

---

## 📋 Descripción del Problema

### **Problemática Principal: Imprecisión en Cálculos Monetarios**

En el desarrollo de aplicaciones que manejan dinero, existe un problema fundamental con JavaScript que puede causar pérdidas económicas reales y errores contables críticos. Este problema se manifiesta en varios niveles:

#### **1. Error de Punto Flotante IEEE 754**
JavaScript utiliza el estándar IEEE 754 para representar números, lo que causa imprecisiones en operaciones decimales:

```javascript
// Ejemplos problemáticos en JavaScript nativo:
console.log(0.1 + 0.2);           // 0.30000000000000004 (❌ Incorrecto)
console.log(0.3 - 0.1);           // 0.19999999999999998 (❌ Incorrecto)
console.log(0.07 * 100);          // 7.000000000000001   (❌ Incorrecto)
console.log(25.99 * 1.08);        // 28.069199999999996  (❌ Incorrecto)

// Lo que esperamos vs lo que obtenemos:
const precio = 19.95;
const impuesto = 0.08;
const total = precio * (1 + impuesto);
console.log(total);               // 21.546000000000003 (❌ Debería ser 21.55)
```

#### **2. Problemas en Aplicaciones Financieras Reales**
Este error se magnifica en aplicaciones del mundo real:

- **E-commerce**: Un producto de $19.99 + impuesto 8% = $21.5892 en lugar de $21.59
- **Contabilidad**: Balance de $1000.00 - $999.99 = $0.009999999999990905
- **Conversión de monedas**: 100 USD a COP podría dar 399,999.99999 en lugar de 400,000
- **Operaciones bancarias**: Intereses compuestos con errores acumulativos

#### **3. Casos de Uso Específicos que Resuelve Esta Aplicación**

**Problema 1: Conversión Monetaria Imprecisa**
```javascript
// Problema común:
const dolares = 100;
const tasaCOP = 4000.25;
const pesos = dolares * tasaCOP;  // 400025.0000000001 (❌)

// Nuestra solución:
const conversion = currency(dolares).multiply(tasaCOP); // 400025.00 (✅)
```

**Problema 2: Acumulación de Errores**
```javascript
// Problema en bucles:
let total = 0;
for (let i = 0; i < 100; i++) {
    total += 0.01;  // Acumula errores de redondeo
}
console.log(total); // 0.9999999999999999 (❌ Debería ser 1.00)
```

**Problema 3: Operaciones Complejas**
```javascript
// Cálculo de IVA problemático:
const subtotal = 123.45;
const iva = subtotal * 0.19;     // 23.455000000000002 (❌)
const total = subtotal + iva;    // 146.905 (❌ Debería ser 146.91)
```

#### **4. Impacto en Diferentes Sectores**

- **Startups FinTech**: Errores de centavos se acumulan y causan desbalances contables
- **Comercio Electrónico**: Diferencias en totales de carreras de compra
- **Aplicaciones Educativas**: Enseñanza incorrecta de matemáticas financieras  
- **Sistemas Contables**: Discrepancias que requieren ajustes manuales constantes

#### **5. Por Qué los Métodos Tradicionales Fallan**

**`parseFloat()` y `toFixed()` NO resuelven el problema:**
```javascript
// Solución incorrecta común:
const resultado = parseFloat((0.1 + 0.2).toFixed(2)); // Sigue siendo impreciso

// Problemas con toFixed():
const num = 1.005;
console.log(num.toFixed(2)); // "1.00" (❌ Debería ser "1.01")
```



## 📁 Estructura de Archivos

```
📁 Conversor_Monedas/
├── 📄 index.js              # 🚀 Aplicación principal con menú interactivo
├── 📄 tasas-cambio.js       # 💱 Módulo de tasas de cambio entre monedas
├── 📄 package.json          # 📦 Configuración del proyecto y dependencias
├── 📄 package-lock.json     # 🔒 Archivo de bloqueo de dependencias
├── 📁 node_modules/         # 📚 Dependencias instaladas (currency.js, readline-sync)
├── 📄 README.md             # 📖 Documentación completa del proyecto
└── 📄 .gitignore            # 🚫 Archivos a ignorar en control de versiones
```


### **Solución Propuesta**

Esta aplicación resuelve estos problemas implementando:

1. **Aritmética de Precisión Infinita**: Usando `currency.js` que maneja internamente enteros
2. **Validaciones Robustas**: Sistema de verificación de entradas y resultados
3. **Interfaz Segura**: Prevención de errores humanos en entrada de datos
4. **Trazabilidad Completa**: Historial para auditoria y verificación
5. **Casos de Prueba**: Validación de operaciones críticas

**Antes vs Después:**
```javascript
// ❌ JavaScript Nativo (PROBLEMÁTICO):
const conversion = 1000000 * 0.00025; // 249.99999999999997

// ✅ Con currency.js (PRECISO):
const conversion = currency(1000000).multiply(0.00025); // 250.00
```

## 🛠️ Librerías Utilizadas (Con Links Oficiales)

### 📦 currency.js v2.0.4
**🔗 Link Oficial:** https://currency.js.org/  
**📄 Repositorio GitHub:** https://github.com/scurker/currency.js  
**📊 NPM Package:** https://www.npmjs.com/package/currency.js

#### **¿Por Qué Se Eligió Esta Librería?**

**1. Precisión Matemática Absoluta**
```javascript
// ❌ JavaScript Nativo - Problemas de precisión:
console.log(0.1 + 0.2);                    // 0.30000000000000004
console.log(0.2 * 3);                      // 0.6000000000000001
console.log(parseFloat((0.1 + 0.2).toFixed(2))); // Sigue siendo impreciso internamente

// ✅ currency.js - Precisión garantizada:
console.log(currency(0.1).add(0.2).value); // 0.3
console.log(currency(0.2).multiply(3).value); // 0.6
console.log(currency(0.1).add(0.2).format()); // "$0.30"
```

**2. Algoritmo Interno de Enteros**
```javascript
// currency.js convierte internamente a enteros:
// 0.1 → 10 cents
// 0.2 → 20 cents  
// 10 + 20 = 30 cents → 0.3 dollars ✅

// Ejemplo real de conversión:
const dolares = currency(1000); // Internamente: 100000 cents
const pesos = dolares.multiply(4000.25); // 400025000 cents
console.log(pesos.format()); // "$400,025.00" ✅
```

**3. API Fluida e Intuitiva**
```javascript
// Encadenamiento de operaciones:
const factura = currency(150.75)
    .add(25.50)        // + IVA
    .multiply(1.08)    // + Impuesto adicional
    .subtract(10.00);  // - Descuento
    
console.log(factura.format()); // "$180.27"

// Comparaciones seguras:
const precio1 = currency(19.95);
const precio2 = currency(19.94);
console.log(precio1.value > precio2.value); // true ✅
```

**4. Formateo Automático y Localización**
```javascript
// Formateo automático:
currency(1234.56).format();           // "$1,234.56"
currency(1234.56).format(true);       // "1,234.56" (sin símbolo)

// Configuración personalizada:
const euro = value => currency(value, { 
    symbol: '€', 
    separator: '.', 
    decimal: ',' 
});
euro(1234.56).format(); // "€1.234,56"
```

**5. Rendimiento y Tamaño**
- **Tamaño minificado:** ~6KB (muy liviano)
- **Sin dependencias:** No añade peso extra al proyecto
- **Rápido:** Operaciones optimizadas para enteros
- **Compatible:** IE6+, Node.js, todos los browsers modernos

---

### 🎮 readline-sync v1.4.10
**🔗 Link Oficial:** https://www.npmjs.com/package/readline-sync  
**📄 Repositorio GitHub:** https://github.com/anseki/readline-sync  
**📖 Documentación:** https://github.com/anseki/readline-sync/blob/master/README.md

#### **¿Por Qué Se Eligió Esta Librería?**

**1. Interfaz Interactiva Síncrona**
```javascript
// ❌ Problema con readline nativo de Node.js (asíncrono):
const readline = require('readline');
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Código complejo y difícil de mantener:
rl.question('¿Cuál es tu nombre? ', (answer) => {
    console.log(`Hola ${answer}!`);
    rl.question('¿Cuál es tu edad? ', (age) => {
        console.log(`Tienes ${age} años`);
        // Callback hell...
        rl.close();
    });
});

// ✅ readline-sync - Simple y directo:
const readlineSync = require('readline-sync');
const nombre = readlineSync.question('¿Cuál es tu nombre? ');
const edad = readlineSync.questionInt('¿Cuál es tu edad? ');
console.log(`Hola ${nombre}, tienes ${edad} años`);
```

**2. Validación de Tipos Integrada**
```javascript
// Validación automática de números:
const cantidad = readlineSync.questionFloat('Cantidad: '); // Solo acepta números flotantes
const opcion = readlineSync.questionInt('Opción (1-4): ');   // Solo acepta enteros

// Validación personalizada:
const moneda = readlineSync.question('Moneda (COP/USD/EUR): ', {
    limit: ['COP', 'USD', 'EUR'],
    limitMessage: 'Debe ser COP, USD o EUR'
});

// Entrada con máscara (para contraseñas):
const password = readlineSync.question('Password: ', { hideEchoBack: true });
```

**3. Cross-Platform y Confiable**
```javascript
// Funciona idénticamente en:
// ✅ Windows (cmd, PowerShell, Git Bash)
// ✅ macOS (Terminal, iTerm)
// ✅ Linux (bash, zsh, fish)
// ✅ CI/CD environments (GitHub Actions, Travis, etc.)

// Sin configuración adicional requerida
```

**4. Control Total de la Experiencia de Usuario**
```javascript
// Menús interactivos:
const opciones = ['Convertir', 'Calcular', 'Historial', 'Salir'];
const index = readlineSync.keyInSelect(opciones, '¿Qué deseas hacer?');
console.log(`Seleccionaste: ${opciones[index]}`);

// Confirmaciones:
const confirmar = readlineSync.keyInYN('¿Continuar?');
if (confirmar) {
    console.log('Continuando...');
}

// Entrada de tecla única:
console.log('Presiona cualquier tecla para continuar...');
readlineSync.keyInPause();
```

## 🔧 Explicación Detallada de la Implementación

### **Arquitectura del Sistema Completo**

```mermaid
graph TB
    A[👤 Usuario] --> B[🎮 index.js - Interfaz Principal]
    B --> C[💰 tasas-cambio.js - Lógica de Negocio]
    B --> D[📦 currency.js - Cálculos Precisos]
    B --> E[🎮 readline-sync - Entrada de Usuario]
    C --> F[📊 Base de Tasas de Cambio]
    D --> G[💡 Operaciones Matemáticas]
    E --> H[✅ Validación de Entrada]
    
    subgraph "Módulos del Sistema"
        B
        C
        D
        E
    end
    
    subgraph "Funcionalidades"
        F
        G
        H
        I[📝 Historial de Conversiones]
        J[🔄 Conversión de Monedas]
        K[🧮 Operaciones Aritméticas]
    end
    
    B --> I
    B --> J
    B --> K
```

### **1. Estructura de Archivos y Responsabilidades**

```javascript
Conversor_Monedas/
├── 📄 index.js              // 🎮 CONTROLADOR PRINCIPAL
│   ├── main()               // → Función principal y ciclo de vida
│   ├── mostrarMenu()        // → Renderizado de interfaz
│   ├── convertirMonedas()   // → Lógica de conversión
│   ├── operacionesMonetarias() // → Calculadora avanzada
│   └── mostrarHistorial()   // → Sistema de auditoría
│
├── 📄 tasas-cambio.js       // 💰 MODELO DE DATOS
│   ├── TASAS_CAMBIO{}       // → Base de datos de tasas
│   ├── obtenerTasaCambio()  // → API de consulta
│   └── obtenerMonedasDisponibles() // → Validación de monedas
│
├── 📄 package.json          // 📦 CONFIGURACIÓN
└── 📄 README.md            // 📖 DOCUMENTACIÓN
```

### **2. Implementación del Módulo Principal (`index.js`)**

#### **🎮 Función Principal - Ciclo de Vida de la Aplicación**
```javascript
function main() {
    // 1. Inicialización y bienvenida
    console.log('¡Bienvenido al Conversor de Monedas! 🪙');
    console.log('Esta aplicación te ayuda a convertir monedas y realizar operaciones monetarias.');
    
    let continuar = true;
    
    // 2. Bucle principal de la aplicación
    while (continuar) {
        mostrarMenu();                                          // Mostrar opciones
        const opcion = readlineSync.questionInt('Selecciona una opción (1-4): '); // Capturar entrada
        
        // 3. Router/Switch de funcionalidades
        switch (opcion) {
            case 1: convertirMonedas(); break;                  // 💱 Conversión
            case 2: operacionesMonetarias(); break;             // 🧮 Cálculos
            case 3: mostrarHistorial(); break;                  // 📋 Historial
            case 4: 
                console.log('\n👋 ¡Gracias por usar el Conversor de Monedas!');
                continuar = false; break;                       // 🚪 Salir
            default:
                console.log('❌ Opción no válida. Por favor, selecciona 1-4.'); // ⚠️ Error
        }
        
        // 4. Pausa para UX (excepto al salir)
        if (continuar) {
            readlineSync.question('\nPresiona Enter para continuar...');
        }
    }
}
```

#### **💱 Sistema de Conversión de Monedas**
```javascript
function convertirMonedas() {
    console.log('\n🔄 CONVERSIÓN DE MONEDAS');
    console.log('-'.repeat(30));
    
    // 1. MOSTRAR CONTEXTO
    const monedas = obtenerMonedasDisponibles();              // ['COP', 'USD', 'EUR']
    console.log('Monedas disponibles:', monedas.join(', '));
    
    // 2. CAPTURA DE DATOS CON VALIDACIÓN
    const cantidad = readlineSync.questionFloat('Ingresa la cantidad a convertir: ');
    const monedaOrigen = readlineSync.question('Moneda origen (COP/USD/EUR): ').toUpperCase();
    const monedaDestino = readlineSync.question('Moneda destino (COP/USD/EUR): ').toUpperCase();
    
    // 3. VALIDACIÓN DE NEGOCIO
    if (!monedas.includes(monedaOrigen) || !monedas.includes(monedaDestino)) {
        console.log('❌ Error: Moneda no válida');
        return; // Early return para evitar ejecución innecesaria
    }
    
    // 4. OBTENCIÓN DE TASA DE CAMBIO
    const tasa = obtenerTasaCambio(monedaOrigen, monedaDestino);
    
    if (tasa === null) {
        console.log('❌ Error: No se pudo obtener la tasa de cambio');
        return;
    }
    
    // 5. CÁLCULO PRECISO CON CURRENCY.JS
    const cantidadOriginal = currency(cantidad);              // Convierte a objeto currency
    const cantidadConvertida = cantidadOriginal.multiply(tasa); // Multiplicación precisa
    
    // 6. PRESENTACIÓN DE RESULTADOS
    console.log('\n✅ RESULTADO:');
    console.log(`${cantidadOriginal.format()} ${monedaOrigen} = ${cantidadConvertida.format()} ${monedaDestino}`);
    console.log(`Tasa de cambio: 1 ${monedaOrigen} = ${tasa} ${monedaDestino}`);
    
    // 7. PERSISTENCIA EN HISTORIAL
    const conversion = {
        fecha: new Date().toLocaleString(),                   // Timestamp legible
        cantidad: cantidadOriginal.format(),                  // Cantidad formateada
        monedaOrigen,
        monedaDestino,
        resultado: cantidadConvertida.format(),               // Resultado formateado
        tasa
    };
    historial.push(conversion);                               // Añadir al array global
}
```

#### **🧮 Sistema de Operaciones Monetarias**
```javascript
function operacionesMonetarias() {
    console.log('\n🧮 OPERACIONES CON VALORES MONETARIOS');
    console.log('-'.repeat(40));
    
    // 1. SELECCIÓN DE MONEDA
    const monedas = obtenerMonedasDisponibles();
    console.log('Monedas disponibles:', monedas.join(', '));
    
    const moneda = readlineSync.question('Selecciona la moneda (COP/USD/EUR): ').toUpperCase();
    
    if (!monedas.includes(moneda)) {
        console.log('❌ Error: Moneda no válida');
        return;
    }
    
    // 2. MENÚ DE OPERACIONES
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
    
    // 3. CAPTURA DE OPERANDOS
    const valor1 = readlineSync.questionFloat('Primer valor: ');
    const valor2 = readlineSync.questionFloat('Segundo valor: ');
    
    // 4. CONVERSIÓN A OBJETOS CURRENCY PARA PRECISIÓN
    const num1 = currency(valor1);
    const num2 = currency(valor2);
    let resultado;
    let simbolo;
    
    // 5. SWITCH DE OPERACIONES MATEMÁTICAS
    switch (operacion) {
        case 1:
            resultado = num1.add(num2);        // Suma precisa
            simbolo = '+';
            break;
        case 2:
            resultado = num1.subtract(num2);   // Resta precisa
            simbolo = '-';
            break;
        case 3:
            resultado = num1.multiply(num2);   // Multiplicación precisa
            simbolo = '×';
            break;
        case 4:
            // 6. VALIDACIÓN ESPECIAL PARA DIVISIÓN
            if (num2.value === 0) {
                console.log('❌ Error: No se puede dividir por cero');
                return;
            }
            resultado = num1.divide(num2);     // División precisa
            simbolo = '÷';
            break;
    }
    
    // 7. PRESENTACIÓN DEL RESULTADO
    console.log('\n✅ RESULTADO:');
    console.log(`${num1.format()} ${simbolo} ${num2.format()} = ${resultado.format()} ${moneda}`);
}
```

### **3. Implementación del Módulo de Tasas (`tasas-cambio.js`)**

```javascript
// SISTEMA DE TASAS DE CAMBIO BIDIRECCIONAL
const TASAS_CAMBIO = {
    COP: {                                      // Peso colombiano como base
        USD: 0.00025,                          // 1 COP = 0.00025 USD (~4000 COP = 1 USD)
        EUR: 0.00023                           // 1 COP = 0.00023 EUR (~4300 COP = 1 EUR)
    },
    USD: {                                      // Dólar estadounidense como base
        COP: 4000,                             // 1 USD = 4000 COP
        EUR: 0.92                              // 1 USD = 0.92 EUR
    },
    EUR: {                                      // Euro como base
        COP: 4300,                             // 1 EUR = 4300 COP
        USD: 1.09                              // 1 EUR = 1.09 USD
    }
};

// API PÚBLICA PARA OBTENER TASAS
function obtenerTasaCambio(desde, hacia) {
    // Validación de parámetros
    if (typeof desde !== 'string' || typeof hacia !== 'string') {
        return null;
    }
    
    // Normalización de entrada
    desde = desde.toUpperCase();
    hacia = hacia.toUpperCase();
    
    // Caso especial: misma moneda
    if (desde === hacia) {
        return 1;
    }
    
    // Búsqueda en la matriz bidireccional
    if (TASAS_CAMBIO[desde] && TASAS_CAMBIO[desde][hacia]) {
        return TASAS_CAMBIO[desde][hacia];
    }
    
    // No existe la conversión
    return null;
}

// API PARA OBTENER LISTA DE MONEDAS SOPORTADAS
function obtenerMonedasDisponibles() {
    return Object.keys(TASAS_CAMBIO);          // ['COP', 'USD', 'EUR']
}

// EXPORTACIÓN DE MÓDULO
module.exports = {
    obtenerTasaCambio,
    obtenerMonedasDisponibles,
    TASAS_CAMBIO                               // Para testing o debugging
};
```

### **4. Sistema de Historial y Persistencia**

```javascript
// ESTRUCTURA GLOBAL DEL HISTORIAL
let historial = [];

// MODELO DE DATOS DE UNA CONVERSIÓN
const modeloConversion = {
    fecha: "2024-12-10 14:30:25",            // Timestamp legible para humanos
    cantidad: "$100,000.00",                  // Cantidad original formateada
    monedaOrigen: "COP",                      // Código ISO de moneda origen
    monedaDestino: "USD",                     // Código ISO de moneda destino
    resultado: "$25.00",                      // Resultado formateado
    tasa: 0.00025                            // Tasa utilizada (para auditoría)
};

// FUNCIÓN DE PRESENTACIÓN DEL HISTORIAL
function mostrarHistorial() {
    console.log('\n📋 HISTORIAL DE CONVERSIONES');
    console.log('-'.repeat(50));
    
    if (historial.length === 0) {
        console.log('No hay conversiones en el historial.');
        return;
    }
    
    // Iteración con índices para numeración
    historial.forEach((conversion, index) => {
        console.log(`${index + 1}. ${conversion.fecha}`);
        console.log(`   ${conversion.cantidad} ${conversion.monedaOrigen} → ${conversion.resultado} ${conversion.monedaDestino}`);
        console.log(`   Tasa: 1 ${conversion.monedaOrigen} = ${conversion.tasa} ${conversion.monedaDestino}`);
        console.log(''); // Línea en blanco para separación
    });
}
```

### Flujo de Ejecución

#### 1. **Inicio de la Aplicación** (`main()`)
```javascript
function main() {
    console.log('¡Bienvenido al Conversor de Monedas! 🪙');
    let continuar = true;
    
    while (continuar) {
        mostrarMenu();
        const opcion = readlineSync.questionInt('Selecciona una opción (1-4): ');
        // Procesamiento según opción elegida
    }
}
```

#### 2. **Conversión de Monedas** (Opción 1)
```mermaid
graph TD
    A[Usuario selecciona conversión] --> B[Mostrar monedas disponibles]
    B --> C[Solicitar cantidad]
    C --> D[Solicitar moneda origen]
    D --> E[Solicitar moneda destino]
    E --> F[Validar monedas]
    F --> G{¿Válidas?}
    G -->|No| H[Mostrar error]
    G -->|Sí| I[Obtener tasa de cambio]
    I --> J[Realizar cálculo con currency.js]
    J --> K[Mostrar resultado]
    K --> L[Guardar en historial]
```

**Proceso detallado**:
1. **Entrada de datos**: Usa `readline-sync` para capturar cantidad y monedas
2. **Validación**: Verifica que las monedas estén en la lista permitida
3. **Obtención de tasa**: Consulta el módulo `tasas-cambio.js`
4. **Cálculo preciso**: Usa `currency.js` para multiplicar cantidad × tasa
5. **Almacenamiento**: Guarda la operación en el array `historial`

#### 3. **Operaciones Monetarias** (Opción 2)
```javascript
// Proceso de operaciones aritméticas
const num1 = currency(valor1);
const num2 = currency(valor2);

switch (operacion) {
    case 1: resultado = num1.add(num2); break;      // Suma
    case 2: resultado = num1.subtract(num2); break; // Resta
    case 3: resultado = num1.multiply(num2); break; // Multiplicación
    case 4: resultado = num1.divide(num2); break;   // División
}
```

#### 4. **Sistema de Tasas de Cambio** (`tasas-cambio.js`)
```javascript
const TASAS_CAMBIO = {
    COP: { USD: 0.00025, EUR: 0.00023 },
    USD: { COP: 4000, EUR: 0.92 },
    EUR: { COP: 4300, USD: 1.09 }
};

function obtenerTasaCambio(desde, hacia) {
    if (TASAS_CAMBIO[desde] && TASAS_CAMBIO[desde][hacia]) {
        return TASAS_CAMBIO[desde][hacia];
    }
    return null; // Conversión no disponible
}
```

**Características del sistema de tasas**:
- **Estructura bidireccional**: Cada moneda puede convertirse a cualquier otra
- **Validación automática**: Retorna `null` si no existe la conversión
- **Fácil mantenimiento**: Tasas centralizadas en un objeto
- **Escalabilidad**: Fácil agregar nuevas monedas

#### 5. **Gestión del Historial**
```javascript
// Estructura de cada registro
const conversion = {
    fecha: new Date().toLocaleString(),      // Timestamp
    cantidad: cantidadOriginal.format(),     // Cantidad formateada
    monedaOrigen,                           // Moneda de origen
    monedaDestino,                          // Moneda destino
    resultado: cantidadConvertida.format(), // Resultado formateado
    tasa                                    // Tasa utilizada
};
historial.push(conversion);
```

### Manejo de Errores y Validaciones

#### 1. **Validación de Monedas**
```javascript
if (!monedas.includes(monedaOrigen) || !monedas.includes(monedaDestino)) {
    console.log('❌ Error: Moneda no válida');
    return;
}
```

#### 2. **Validación de División por Cero**
```javascript
if (num2.value === 0) {
    console.log('❌ Error: No se puede dividir por cero');
    return;
}
```

#### 3. **Validación de Tasas**
```javascript
if (tasa === null) {
    console.log('❌ Error: No se pudo obtener la tasa de cambio');
    return;
}
```

## 📊 Ejemplos de Uso Completos

### Conversión de Monedas
```bash
🔄 CONVERSIÓN DE MONEDAS
------------------------------
Monedas disponibles: COP, USD, EUR
Ingresa la cantidad a convertir: 1000000
Moneda origen (COP/USD/EUR): COP
Moneda destino (COP/USD/EUR): USD

✅ RESULTADO:
$1,000,000.00 COP = $250.00 USD
Tasa de cambio: 1 COP = 0.00025 USD
```

### Operaciones Monetarias
```bash
🧮 OPERACIONES CON VALORES MONETARIOS
----------------------------------------
Monedas disponibles: COP, USD, EUR
Selecciona la moneda (COP/USD/EUR): USD

Operaciones disponibles:
1. Suma
2. Resta
3. Multiplicación
4. División

Selecciona operación (1-4): 1
Primer valor: 150.75
Segundo valor: 89.25

✅ RESULTADO:
$150.75 + $89.25 = $240.00 USD
```

## 🎯 Casos de Uso Reales

1. **Contabilidad Personal**: Convertir gastos en diferentes monedas
2. **E-commerce**: Calcular precios en múltiples monedas
3. **Educación Financiera**: Enseñar operaciones monetarias precisas
4. **Auditoría**: Mantener historial de conversiones realizadas

## 🚀 Instrucciones Claras de Instalación y Uso

### **📋 Requisitos del Sistema**

#### **Requisitos Mínimos:**
- **Node.js**: versión 12.0 o superior
- **npm**: versión 6.0 o superior  
- **Sistema Operativo**: Windows 10, macOS 10.14, Linux Ubuntu 18.04 o superior
- **Memoria RAM**: Mínimo 512 MB disponible
- **Espacio en disco**: 50 MB libres

#### **Verificar Requisitos:**
```bash
# Verificar versión de Node.js
node --version          # Debe mostrar v12.0 o superior

# Verificar versión de npm
npm --version           # Debe mostrar v6.0 o superior

# Verificar que git esté disponible (opcional)
git --version           # Para clonar el repositorio
```

---

### **⬇️ Proceso de Instalación Paso a Paso**

#### **Método 1: Clonar desde Repositorio (Recomendado)**

```bash
# 1. Clonar el repositorio
git clone https://github.com/tu-usuario/Conversor_Monedas.git
cd Conversor_Monedas

# 2. Verificar archivos descargados
ls -la
# Deberías ver:
# ├── index.js
# ├── tasas-cambio.js
# ├── package.json
# └── README.md

# 3. Instalar dependencias
npm install
# Esto creará:
# ├── node_modules/ (folder con librerías)
# └── package-lock.json (lock de versiones)

# 4. Verificar instalación exitosa
npm list
# Debería mostrar:
# ├── currency.js@2.0.4
# └── readline-sync@1.4.10

# 5. Ejecutar la aplicación
npm start
```

#### **Método 2: Descarga Manual**

```bash
# 1. Crear directorio del proyecto
mkdir Conversor_Monedas
cd Conversor_Monedas

# 2. Descargar archivos (copiar contenido desde el repositorio):
# - index.js
# - tasas-cambio.js  
# - package.json

# 3. Inicializar proyecto e instalar dependencias
npm install

# 4. Ejecutar aplicación
node index.js
```

#### **Método 3: Usando npx (Ejecución Directa)**

```bash
# Ejecutar sin instalación (si está disponible en npm)
npx conversor-monedas

# O ejecutar directamente desde GitHub
npx https://github.com/tu-usuario/Conversor_Monedas
```

---

### **🎮 Manual de Uso Completo**

#### **🚀 Iniciar la Aplicación**

```bash
# Desde la carpeta del proyecto, ejecuta:
npm start

# O alternativamente:
node index.js

# También puedes usar:
npm run start
```

**Salida esperada al iniciar:**
```
¡Bienvenido al Conversor de Monedas! 🪙
Esta aplicación te ayuda a convertir monedas y realizar operaciones monetarias.

==================================================
🪙 CONVERSOR DE MONEDAS - Node.js
==================================================
1. 💱 Convertir monedas
2. ➕➖ Operaciones con valores monetarios  
3. 📋 Ver historial de conversiones
4. ❌ Salir
==================================================
Selecciona una opción (1-4):
```

---

#### **💱 Opción 1: Convertir Monedas**

**Paso a paso:**

1. **Seleccionar la opción:**
   ```
   Selecciona una opción (1-4): 1
   ```

2. **La aplicación muestra las monedas disponibles:**
   ```
   🔄 CONVERSIÓN DE MONEDAS
   ------------------------------
   Monedas disponibles: COP, USD, EUR
   ```

3. **Ingresar cantidad a convertir:**
   ```
   Ingresa la cantidad a convertir: 1000000
   ```
   > **Tip:** Puedes usar números decimales (ej: 1500.75)

4. **Seleccionar moneda de origen:**
   ```
   Moneda origen (COP/USD/EUR): COP
   ```
   > **Tip:** No es case-sensitive, puedes escribir "cop", "COP" o "Cop"

5. **Seleccionar moneda de destino:**
   ```
   Moneda destino (COP/USD/EUR): USD
   ```

6. **Ver resultado:**
   ```
   ✅ RESULTADO:
   $1,000,000.00 COP = $250.00 USD
   Tasa de cambio: 1 COP = 0.00025 USD
   ```

**Conversiones Soportadas:**
- **COP ↔ USD**: Peso colombiano ↔ Dólar estadounidense
- **COP ↔ EUR**: Peso colombiano ↔ Euro  
- **USD ↔ EUR**: Dólar estadounidense ↔ Euro

---

#### **🧮 Opción 2: Operaciones Monetarias**

**Operaciones disponibles:**

1. **Suma de valores monetarios**
   ```
   Ejemplo:
   Moneda: USD
   Operación: 1 (Suma)
   Primer valor: 150.75
   Segundo valor: 89.25
   
   Resultado: $150.75 + $89.25 = $240.00 USD
   ```

2. **Resta de valores monetarios**
   ```
   Ejemplo:
   Moneda: EUR
   Operación: 2 (Resta)  
   Primer valor: 500.00
   Segundo valor: 123.45
   
   Resultado: €500.00 - €123.45 = €376.55 EUR
   ```

3. **Multiplicación (ej: aplicar porcentajes)**
   ```
   Ejemplo:
   Moneda: COP
   Operación: 3 (Multiplicación)
   Primer valor: 100000
   Segundo valor: 1.19    # +19% IVA
   
   Resultado: $100,000.00 × 1.19 = $119,000.00 COP
   ```

4. **División (ej: dividir gastos)**
   ```
   Ejemplo:
   Moneda: USD
   Operación: 4 (División)
   Primer valor: 240.00   # Total cuenta restaurante
   Segundo valor: 4       # 4 personas
   
   Resultado: $240.00 ÷ 4.00 = $60.00 USD
   ```

---

#### **📋 Opción 3: Ver Historial**

**Funcionalidad:**
- Muestra todas las conversiones realizadas en la sesión actual
- Incluye fecha y hora exacta de cada conversión
- Muestra la tasa de cambio utilizada para cada conversión
- Ideal para auditoría y revisión

**Ejemplo de salida:**
```
📋 HISTORIAL DE CONVERSIONES
--------------------------------------------------
1. 2024-12-10 14:30:25
   $1,000,000.00 COP → $250.00 USD
   Tasa: 1 COP = 0.00025 USD

2. 2024-12-10 14:32:10  
   $100.00 USD → €92.00 EUR
   Tasa: 1 USD = 0.92 EUR

3. 2024-12-10 14:35:45
   €500.00 EUR → $2,150,000.00 COP
   Tasa: 1 EUR = 4300 COP
```

---

#### **❌ Opción 4: Salir**

**Para cerrar la aplicación:**
```
Selecciona una opción (1-4): 4

👋 ¡Gracias por usar el Conversor de Monedas!
```

---

### **🛠️ Solución de Problemas Comunes**

#### **❌ Error: "command not found: node"**
```bash
# Instalar Node.js desde https://nodejs.org/
# O usando un package manager:

# Ubuntu/Debian:
sudo apt update && sudo apt install nodejs npm

# macOS con Homebrew:
brew install node npm

# Windows con Chocolatey:
choco install nodejs npm
```

#### **❌ Error: "Cannot find module 'currency.js'"**
```bash
# Asegúrate de estar en el directorio correcto
cd Conversor_Monedas

# Instala las dependencias
npm install

# Verifica que se instalaron correctamente
ls node_modules/
```

#### **❌ Error: "permission denied"**
```bash
# En Linux/macOS, puede requerirse sudo:
sudo npm install

# O configurar npm para no requerir sudo:
mkdir ~/.npm-global
npm config set prefix '~/.npm-global'
echo 'export PATH=~/.npm-global/bin:$PATH' >> ~/.profile
source ~/.profile
```

#### **❌ La aplicación no responde**
- **Windows**: Presiona `Ctrl + C` para forzar cierre
- **macOS/Linux**: Presiona `Ctrl + C` para forzar cierre
- Luego reinicia con `npm start`

#### **❌ Error: "Moneda no válida"**
- Solo se aceptan: **COP**, **USD**, **EUR**
- No es case-sensitive: puedes escribir "usd", "USD", "Usd"
- No uses símbolos: escribe "USD" no "$"

#### **❌ Error: "No se puede dividir por cero"**
- En operaciones de división, el segundo valor no puede ser 0
- Verifica que ingresaste un número válido distinto de cero

---

### **🔍 Comandos de Verificación**

**Verificar que todo funciona correctamente:**
```bash
# 1. Verificar estructura del proyecto
ls -la
# Debe mostrar: index.js, tasas-cambio.js, package.json

# 2. Verificar dependencias instaladas
npm list
# Debe mostrar: currency.js@2.0.4, readline-sync@1.4.10

# 3. Probar ejecución
node -e "console.log('Node.js funciona correctamente')"

# 4. Ejecutar aplicación
npm start
```

**Ejecutar con opciones de debug:**
```bash
# Mostrar información adicional
DEBUG=* node index.js

# Ejecutar con logs detallados
node --trace-warnings index.js
```
## 🔮 Posibles Mejoras Futuras

1. **API de Tasas en Tiempo Real**: Integración con servicios como CurrencyAPI
2. **Base de Datos**: Persistir historial entre sesiones
3. **Más Monedas**: Soporte para criptomonedas y más divisas fiat
4. **Interfaz Web**: Versión con React o Vue.js
5. **Export de Historial**: Generar reportes en PDF/Excel

## 🎓 Aprendizajes del Proyecto

Este proyecto demuestra:
- ✅ **Modularización**: Separación de responsabilidades en archivos
- ✅ **Gestión de Dependencias**: Uso efectivo de npm y librerías externas
- ✅ **Manejo de Errores**: Validaciones robustas en toda la aplicación
- ✅ **UX en CLI**: Creación de interfaces de consola amigables
- ✅ **Precisión Numérica**: Manejo correcto de operaciones con dinero
- ✅ **Documentación**: Código bien comentado y documentado


---

*¡Una aplicación completa que combina lo mejor de JavaScript con herramientas especializadas para crear una experiencia robusta y confiable! 🚀
.*


---
### Información de Contacto
- **Desarrolladores**: Daniel Vinasco, Ricardo Palomino, Santiago Romero
- **GitHub**: [@DanielSantiagoV](https://github.com/DanielSantiagoV)


---

<p align="center">
  Developed with ❤️ by Daniel Vinasco, Ricardo Palomino & Santiago Romero<br>
  🔥 <b><a href="https://github.com/DanielSantiagoV">Visit our GitHub</a></b> 🚀
</p>



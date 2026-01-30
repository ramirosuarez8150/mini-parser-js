# Mini Parser de Mensajes – JavaScript

Pequeño parser en JavaScript para interpretar mensajes de texto estructurados con el formato:

<tipo> <cantidad> <producto>

Ejemplos válidos:
entrada 5 coca cola  
salida 12 leche descremada entera

---

## Funcionalidad

El parser interpreta mensajes de texto y devuelve un objeto estructurado con:

- tipo: entrada o salida
- cantidad: número entero
- producto: texto libre (soporta múltiples palabras)

En caso de mensajes inválidos, devuelve errores claros y controlados.

---

## Características

- Normalización del mensaje (minúsculas)
- Validación de tipo y cantidad
- Soporte para productos con múltiples palabras
- Manejo de errores sin romper el flujo
- Salida consistente en formato objeto JavaScript
- Fácil integración en bots, APIs o sistemas de stock

---

## Ejemplo de uso

```js
const resultado = parsearMensaje("Entrada 5 Coca Cola");

console.log(resultado);

/*
{
  tipo: 'entrada',
  cantidad: 5,
  producto: 'coca cola'
}
*/
Manejo de errores
parsearMensaje("entrada cinco coca");
// Error: la cantidad no es un número válido

parsearMensaje("ingreso 5 agua");
// Error: el tipo debe ser 'entrada' o 'salida'

parsearMensaje("entrada 3");
// Error: mensaje incompleto
Implementación
Normalización del texto (toLowerCase)

Tokenización del mensaje (split)

Validación de tipo, cantidad y estructura

Reconstrucción del producto (slice + join)

Retorno de objeto JavaScript estructurado

Estructura del proyecto
mini-parser-js/
├── index.js      # Lógica principal del parser
└── README.md     # Documentación
Tecnologías utilizadas
JavaScript (Node.js)

Nota
Proyecto desarrollado como práctica de procesamiento de texto, validación de datos y lógica backend en JavaScript.

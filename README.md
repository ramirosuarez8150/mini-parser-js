Mini Parser de Mensajes – Proyecto en JavaScript

Un mini-parser escrito en JavaScript que interpreta mensajes de texto con el formato:

tipo cantidad producto


Ejemplos:

Entrada 5 Coca Cola

salida 12 leche descremada entera

El parser detecta:

tipo → entrada o salida

cantidad → número entero

producto → todo lo que venga después de la cantidad

mensajes inválidos → devuelve errores claros

🚀 Características principales

✔ Normaliza el mensaje (lowercase)
✔ Divide el texto en partes
✔ Aplica validaciones profesionales
✔ Detecta tipo, cantidad y producto
✔ Permite productos multi-palabra
✔ Devuelve un objeto JavaScript estructurado
✔ No se rompe con mensajes incorrectos
✔ Fácil de integrar a bots, APIs o sistemas de stock

📌 Ejemplo de uso
const resultado = parsearMensaje("Entrada 5 Coca Cola");

console.log(resultado);

/*
{
    tipo: 'entrada',
    cantidad: 5,
    producto: 'coca cola'
}
*/

🧠 Cómo funciona internamente

Convierte el mensaje a minúsculas → toLowerCase()

Separa las palabras → split(" ")

Valida:

cantidad numérica

tipo válido

mensaje completo

Reconstruye el producto → slice(2).join(" ")

Devuelve un objeto con la estructura final.

⚠️ Manejo de errores
parsearMensaje("entrada cinco coca");
→ Error: la cantidad no es un número válido.

parsearMensaje("ingreso 5 agua");
→ Error: el tipo debe ser 'entrada' o 'salida'.

parsearMensaje("entrada 3");
→ Error: mensaje incompleto.

🛠 Estructura del proyecto
mini-parser-js/
│
├── index.js       ← Lógica principal del parser
└── README.md      ← Documentación del proyecto

📚 Tecnologías utilizadas

JavaScript (Node.js)

VS Code

Terminal de Node

👤 Autor

Proyecto creado por Ramiro, como parte de su portfolio de aprendizaje práctico en JavaScript.

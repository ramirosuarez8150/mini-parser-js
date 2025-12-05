function parsearMensaje(mensajeOriginal) {

    // 1. Normalizar el mensaje
    const mensaje = mensajeOriginal.toLowerCase();
    console.log("Mensaje normalizado:", mensaje);

    // 2. Dividir en palabras
    const partes = mensaje.split(" ");
    console.log("Partes del mensaje:", partes);

    // 3. Validaciones basicas
    if (partes.legth < 3) {
        console.log("Error: mensaje incompleto. Formato esperado: 'tipo cantidad producto'");
        return null;
    }
    if (isNaN(Number(partes[1]))) {
        console.log("Error: la cantidad no es un numero valido.");
        return null;
    }
    if (partes[0] !== "entrada" && partes[0] !== "salida") {
        console.log("Error: el tipo debe ser 'entrada' o 'salida'.");
        return null;
    }

    // 4. Obtener tipo
    const tipo = partes[0];

    // 5. Obtener cantidad
    const cantidad = Number(partes[1]);

    // 6. Obtener producto (todas las palabras despues de la cantidad)
    const producto = partes.slice(2).join(" ");

    // 7. Crear el objeto final
    const resultado = {
        tipo: tipo,
        cantidad: cantidad,
        producto: producto
    };

    // 8. Mostrar el resultado en pantalla
    console.log("Resultado final del parser:", resultado);

    // 9. Devolver resultado para usarlo en otros sitemas
    return resultado;
}

// Llamada de prueba

parsearMensaje("Entrada 5 coca cola");
# Medición de memoria (H3.5)

## Metodología
Se utilizó **Chrome DevTools → Memoria (Captura de montículo)** para medir la memoria ocupada en el *heap* antes y después de cargar **10.000 registros** de prueba de VetCare en memoria.

## Resultados
- **Antes (`Instantánea 1`):** 102 MB (1.203.961 objetos)
- **Después (`Instantánea 2`):** 103 MB (1.234.302 objetos)
- **Incremento observado:** ~1 MB (+30.341 objetos)

*(Las capturas de evidencia se adjuntan en el Pull Request de esta historia).*

## ¿Qué ocupa memoria y cómo la libera el recolector de basura?
Al cargar 10.000 registros, el motor de JavaScript (V8) reserva espacio dinámico en el *heap* para almacenar el arreglo contenedor, cada objeto de registro (`id`, `cedula`, `mascota`, `especie`) y las cadenas de texto asociadas, lo que explica el incremento de **30.341 objetos (~1 MB)** entre la Instantánea 1 y la Instantánea 2. JavaScript gestiona esta memoria automáticamente mediante el recolector de basura (*Garbage Collector*): mientras una variable o estructura mantenga una referencia a esos objetos, siguen ocupando espacio; una vez que se elimina la referencia (por ejemplo, al cerrar la vista, limpiar la lista o asignar `null`), los objetos quedan inalcanzables y el recolector de basura los libera de forma automática para devolver esa memoria al sistema.
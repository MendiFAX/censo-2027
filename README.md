# El censo menos serio del 2027

Abre index.html en el navegador para probar. Sin endpoint, el envío es simulado.

## Activación
1. Crea una hoja de cálculo de Google con acceso restringido solo a tu cuenta. En Extensiones → Apps Script pega Code.gs, guarda y ejecuta preparar una vez.
2. Implementa como aplicación web que se ejecuta como propietario y permite acceso a cualquier persona. Mantén privados el proyecto vinculado y la hoja. La aplicación solo recibe POST. No agregues una ruta de lectura.
3. Copia la URL terminada en /exec en la constante receiver de index.html. Publica en GitHub Pages desde main, raíz. Prueba desde un celular, confirma la fila en Censo y verifica el bloqueo al recargar antes de distribuir el QR de la URL pública. Elimina la fila de prueba.
4. Descarga Censo como CSV para analizar las respuestas y excluye la columna Control. Nunca subas los datos al repositorio. Desactiva la implementación al terminar.

El identificador aleatorio de Control evita duplicar un envío desde el mismo perfil de navegador. Cambiar de navegador o borrar datos permite volver a participar. Quien conozca el enlace puede enviar respuestas. No se piden nombres ni correos. En grupos pequeños, evita publicar cruces que permitan reconocer personas.

## Pruebas en GitHub Pages

Agrega `?prueba` al enlace publicado para ensayar sin enviar datos, incluso si ya respondiste la encuesta real. Puedes reiniciar en cualquier paso. El borrador queda en la pestaña y se borra al terminar. Sin receptor configurado, ambos enlaces funcionan como simulación.

Para reiniciar una ronda real, primero cierra el receptor, respalda la hoja privada si corresponde y confirma qué filas se quieren eliminar. Para habilitar otra ronda cambia también la versión live-v1 en index.html y vuelve a desplegar. No existe un botón público para borrar votos.

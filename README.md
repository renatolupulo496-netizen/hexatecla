# Hexatecla

En Debian 12 o Ubuntu 24.04 con sesión X11 y Node.js 18 o superior, desde la carpeta donde guardaste el paquete ejecuta `sudo apt install ./hexatecla_0.2.0_all.deb && setsid -f hexatecla-alt`. Solo la instalación usa sudo. En las siguientes sesiones se inicia con el escritorio mediante XDG. No requiere VS Code. Para comprobar el tipo de sesión ejecuta `echo "$XDG_SESSION_TYPE"`. Wayland no está soportado.

Activa Bloq Num, espera un segundo, mantén Alt izquierdo mientras marcas 123 en el teclado numérico y suelta Alt para insertar {. Con 125 obtienes }, con 91 y 93 obtienes los corchetes y con 64 obtienes @. Al apagar Bloq Num se liberan los atajos. El proceso sigue esperando la reactivación. No reserva Bloq Num ni los números sin Alt.

El objeto ASCII contiene los códigos imprimibles 32 a 126. Para los extendidos se usa CP437 sin cero inicial y Windows-1252 con cero inicial. Prueba 164 o 0241 para ñ. No se reproducen todas las configuraciones regionales de Windows. Los códigos no reconocidos se descartan. Algunos programas pueden reservar Alt o ignorar la escritura simulada.

Para quitar el mapeo en la sesión actual apaga Bloq Num. Para desinstalar ejecuta `sudo apt purge hexatecla` y cierra la sesión para terminar el proceso activo.

## Conversión hexadecimal opcional

En VS Code abre un documento editable y pulsa Ctrl+Alt+U. Escribe 00F1 para insertar ñ, 271D para ✝ o 1F600 para 😀. Pulsa Intro para aplicar o Escape para cancelar. Puedes escribir varios códigos separados por espacios. El comando «Hexatecla: Insertar Unicode» también está en la paleta. Reemplaza cada selección o inserta en cada cursor. Para reasignarlo busca hexatecla.insertar en los métodos abreviados de teclado.

En Debian con Node.js 18 o posterior instala el archivo local con `sudo apt install ./hexatecla_0.2.0_all.deb`. Ejecuta `hexatecla 00.2.0020 00F1` para obtener A ñ. Usa `hexatecla -i` para introducir varias líneas y una línea vacía para terminar. En Linux instala la extensión mediante `code --install-extension hexatecla-0.2.0.vsix`.

Cada número es un punto de código Unicode. C3 B1 son dos valores distintos, mientras que 00F1 representa ñ. Algunos valores son invisibles o no tienen un glifo en la fuente elegida. La extensión se registra al terminar el arranque del editor. Solo procesa la entrada que le entregas. No modifica settings.json ni instala un servicio de teclado.

Para desinstalar utiliza `sudo apt remove hexatecla` y `code --uninstall-extension renatolupulo496-netizen.hexatecla` en sus entornos respectivos.

En aplicaciones compatibles de GNOME existe la combinación Ctrl+Mayús+U seguida del código y de Intro. En Debian, unicode -x 00F1 también muestra información del carácter. Para consultar el mapa de caracteres están gucharmap y KCharSelect.

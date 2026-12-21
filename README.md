# Hexatecla

En VS Code abre un documento editable y pulsa Ctrl+Alt+U. Escribe 00F1 para insertar ñ, 271D para ✝ o 1F600 para 😀. Pulsa Intro para aplicar o Escape para cancelar. Puedes escribir varios códigos separados por espacios. El comando «Hexatecla: Insertar Unicode» también está en la paleta. Reemplaza cada selección o inserta en cada cursor. Para reasignarlo busca hexatecla.insertar en los métodos abreviados de teclado.

En Debian con Node.js 18 o posterior instala el archivo local con `sudo apt install ./hexatecla_0.1.0_all.deb`. Ejecuta `hexatecla 0041 0020 00F1` para obtener A ñ. Usa `hexatecla -i` para introducir varias líneas y una línea vacía para terminar. En Linux instala la extensión mediante `code --install-extension hexatecla-0.1.0.vsix`.

Cada número es un punto de código Unicode. C3 B1 son dos valores distintos, mientras que 00F1 representa ñ. Algunos valores son invisibles o no tienen un glifo en la fuente elegida. La extensión se registra al terminar el arranque del editor. Solo procesa la entrada que le entregas. No modifica settings.json ni instala un servicio de teclado.

Para desinstalar utiliza `sudo apt remove hexatecla` y `code --uninstall-extension renatolupulo496-netizen.hexatecla` en sus entornos respectivos.

En aplicaciones compatibles de GNOME existe la combinación Ctrl+Mayús+U seguida del código y de Intro. En Debian, unicode -x 00F1 también muestra información del carácter. Para consultar el mapa de caracteres están gucharmap y KCharSelect.

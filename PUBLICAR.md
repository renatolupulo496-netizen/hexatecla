# Distribución de Hexatecla

El código de convertir.js se comparte entre cli.js y extension.js. El primer módulo convierte la entrada y los otros dos gestionan respectivamente la terminal y el editor. Los archivos de configuración del usuario permanecen intactos.

Para preparar una entrega en Linux usa Debian con dpkg-deb, Git, Node.js 22 o posterior y npm. Ejecuta `npm ci --prefix linux --ignore-scripts` para preparar las dependencias X11. Después de instalar el paquete, con xvfb, xauth, xterm, xfonts-base y x11-xkb-utils ejecuta `xvfb-run -a sh linux/prueba.sh` y repite con el argumento `us`. Ejecuta estas pruebas únicamente en pantallas virtuales aisladas. Actualiza version en package.json y las referencias de instalación en README.md. Ejecuta `sh publicar.sh` desde la raíz. Se ejecutan las pruebas, se generan el paquete de Debian y la extensión y se calculan sus sumas SHA-256. La herramienta de empaquetado se descarga con npx. Los usuarios finales de la terminal únicamente requieren Node.js 18 o posterior.

Comprueba los archivos con `cd dist && sha256sum -c SHA256SUMS`. Prueba la instalación descrita en README.md, incluidas la cancelación y la sustitución de texto seleccionado. Regresa a la raíz del proyecto. Antes de distribuir el código decide la licencia, revisa el identificador del editor y configura origin con el repositorio de destino. Este prototipo no incluye una licencia de redistribución.

Guarda los cambios en Git. Para la primera versión ejecuta `git tag -a v0.2.0 -m Hexatecla` y `git push origin main v0.2.0` una vez elegido y autorizado el destino. Con GitHub CLI autenticado, ejecuta `sh publicar.sh --borrador propietario/repositorio` sustituyendo el destino por el mismo repositorio. El script comprueba las sumas, el estado de Git y la etiqueta antes de subir los tres archivos a un borrador.

Revisa el borrador y la visibilidad del repositorio. Para publicarlo ejecuta `gh release edit v0.2.0 --draft=false --repo propietario/repositorio`. Comparte el enlace a la entrega. Descargar un archivo no ejecuta el instalador. Este flujo distribuye un .deb local y un VSIX, sin añadir un repositorio APT ni publicar en Marketplace.

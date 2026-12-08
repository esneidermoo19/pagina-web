// Descargas del juego: lo único que hay que tocar al publicar una versión nueva.
//
// url: dónde está el archivo. Puede ser:
//   - una ruta de este mismo servidor: "/descargas/NocheDeCampeones-Windows.zip"
//     (los archivos van en la carpeta public/descargas o en el volumen de Coolify), o
//   - un enlace externo, por ejemplo una release de GitHub:
//     "https://github.com/USUARIO/REPO/releases/download/v1.0.0/NocheDeCampeones-Windows.zip"
// disponible: false muestra el botón como "Próximamente".
window.DESCARGAS = {
  version: "1.0.0",
  fecha: "Diciembre 2026",
  pc: {
    disponible: true,
    url: "https://github.com/esneidermoo19/pagina-web/releases/download/v1.0.0/NocheDeCampeones-Windows.zip",
    tamano: "45 MB",
  },
  android: { disponible: true, url: "https://github.com/esneidermoo19/pagina-web/releases/download/v1.0.0/NocheDeCampeones.apk", tamano: "36 MB" },
};

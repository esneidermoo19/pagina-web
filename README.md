# Noche de Campeones · página de descarga

Página estática (HTML + CSS + JS) servida con nginx en un contenedor, pensada para
desplegarse con **Coolify**.

```
pagina-web/
├── Dockerfile          nginx:alpine con la página
├── nginx.conf          caché, descargas como adjunto, tipo MIME del APK, /salud
└── public/
    ├── index.html      la página
    ├── estilos.css
    ├── pagina.js       botones de descarga y visor de capturas
    ├── descargas.js    ← ENLACES Y VERSIÓN: lo único que se toca al publicar
    ├── img/            capturas del juego (WebP) e imagen para compartir
    ├── fuentes/        Anton y Barlow Condensed (OFL), servidas desde aquí
    └── descargas/      los .zip / .apk (no van en git)
```

## Desplegar en Coolify

1. Sube esta carpeta a un repositorio git (GitHub, GitLab, Gitea…).
2. En Coolify: **+ New → Application →** elige el repositorio.
3. **Build Pack: Dockerfile**. Puerto: **80**.
4. Pon tu dominio en **Domains** (p. ej. `https://boxeo.tudominio.com`). Coolify
   saca el certificado HTTPS solo.
5. **Health check** (opcional): ruta `/salud`.
6. Deploy.

## Dónde poner los archivos del juego

Elige una de las dos y ajusta `public/descargas.js`:

**A · GitHub Releases (recomendado).** Crea una release en el repo y adjunta
`NocheDeCampeones-Windows.zip` (y luego el `.apk`). En `descargas.js` pon la URL
de la release:
`https://github.com/USUARIO/REPO/releases/download/v1.0.0/NocheDeCampeones-Windows.zip`

**B · En tu servidor.** En Coolify, en la aplicación: **Storages → + Add → Volume
Mount**, destino `/usr/share/nginx/html/descargas`. Copia los archivos a ese
volumen (por SSH: `docker cp` o directamente en la carpeta del volumen). Deja en
`descargas.js` las rutas `/descargas/...`.

## Publicar una versión nueva

1. Exporta el juego desde Godot y comprime la carpeta de Windows en
   `NocheDeCampeones-Windows.zip`.
2. Sube el archivo (release nueva o volumen).
3. En `descargas.js` cambia `version`, `fecha`, `url` y `tamano`.
4. Commit y push: Coolify vuelve a desplegar solo (si tienes el webhook activado).

Para activar Android cuando esté listo: `android.disponible: true` y su `url`.

## Probar en local

```
cd public
python -m http.server 8080
```
y abre http://localhost:8080 (o con Docker: `docker build -t noche . && docker run -p 8080:80 noche`).

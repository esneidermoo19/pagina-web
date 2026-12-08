# Página de descarga de Noche de Campeones (estática, servida con nginx).
# Coolify: Build Pack "Dockerfile", puerto expuesto 80.
FROM nginx:1.27-alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY public/ /usr/share/nginx/html/

# Las descargas pueden ir dentro de la imagen (public/descargas) o en un volumen
# persistente de Coolify montado en /usr/share/nginx/html/descargas.
RUN mkdir -p /usr/share/nginx/html/descargas

# El APK se sirve desde este servidor (enlace fijo y descargas reanudables en el móvil);
# se toma de la release de GitHub al construir la imagen.
ADD https://github.com/esneidermoo19/pagina-web/releases/download/v1.0.0/NocheDeCampeones.apk /usr/share/nginx/html/descargas/NocheDeCampeones.apk
RUN chmod 644 /usr/share/nginx/html/descargas/*.apk

EXPOSE 80
HEALTHCHECK --interval=30s --timeout=3s CMD wget -qO- http://127.0.0.1/salud >/dev/null || exit 1

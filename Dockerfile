# Static-site hosting for Railway using Caddy (tiny, fast, HTTPS-ready).
FROM caddy:2-alpine

# Web server config
COPY Caddyfile /etc/caddy/Caddyfile

# Site files
COPY index.html /srv/index.html
COPY assets /srv/assets
COPY demo /srv/demo

# Caddy's base image already runs: caddy run --config /etc/caddy/Caddyfile

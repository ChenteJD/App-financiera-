![App Financiera](portada-app-financiera.webp)

# App Financiera

App personal para ver tu salud financiera: registra movimientos y consulta tus finanzas desde el celular y la web.

## Qué incluye

- `back-end/` — API en Node.js con Express. Guarda los datos en DynamoDB de AWS y expone las rutas bajo `/api`.
- `front-end/` — La app (revisa el README dentro de esa carpeta para sus pasos).

## Cómo usarla

### Back-end

1. Entra a la carpeta `back-end` e instala dependencias:

```bash
cd back-end
npm install
```

2. Crea un archivo `.env` con tus datos (este archivo nunca se sube al repo):

```
PORT=5000
AWS_REGION=tu-region
AWS_ACCESS_KEY_ID=tu-access-key
AWS_SECRET_ACCESS_KEY=tu-secret-key
```

3. Arranca el servidor:

```bash
npm start
```

Para desarrollo, con recarga automática:

```bash
npm run dev
```

El servidor responde en `http://localhost:5000` con el mensaje de que la API está funcionando.

## Seguridad

Las claves de AWS se leen de variables de entorno (`.env`), no están escritas en el código. No subas el archivo `.env` al repositorio.

## Licencia

Pendiente de definir. Si quieres que este proyecto sea de uso libre, agrega un archivo `LICENSE` (por ejemplo MIT).

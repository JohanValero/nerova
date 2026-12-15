# DevContainer — Nerova Website (Next.js)

Entorno mínimo y aislado para ejecutar, modificar y testear el sitio web de **Nerova** (Next.js 15 + React 19 + TypeScript + Tailwind CSS), sin dependencias extra de Python, GPU ni bases de datos.

## Qué incluye
- **Imagen base:** `mcr.microsoft.com/devcontainers/base:bookworm` con usuario `vscode` (compatible con `docker exec -it --user vscode <container_name> /bin/bash --login`).
- **Node.js 22 LTS + npm** (`ghcr.io/devcontainers/features/node:1`).
- **CLIs de agentes:** `codex` y `agy` instalados en `/home/vscode/.local/bin` mediante `install-clis.sh`.
- **Puertos expuestos:**
  - `3000` — Servidor de desarrollo (`npm run dev`)
  - `8080` — Vista previa del build estático (`out/`)
- **`host.docker.internal`** habilitado en `runArgs`.

## Uso

### Entrar al contenedor desde terminal
```bash
docker exec -it --user vscode <container_name> /bin/bash --login
```

### Comandos esenciales dentro del contenedor
```bash
# Servidor de desarrollo (http://localhost:3000)
npm run dev

# Verificar linting y tipos
npm run lint

# Generar build estático en ./out
npm run build

# Probar el build estático exactamente como producción (http://localhost:8080)
npx --yes serve out -l 8080
```

### Verificar entorno y CLIs
```bash
node -v
npm -v
codex --version
agy --version
```

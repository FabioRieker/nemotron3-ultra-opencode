# NVIDIA Mission Control — Demo INTERACTIVA (la que mola)

**No es una demo pasiva.** Es una app de terminal interactiva que **hace cosas de verdad**.

## Qué hace (interactivo y real)
-  **Chat en vivo con Nemotron**: escribes un prompt y lo ejecuta de verdad vía `opencode run` (modelo real).
-  **Genera código con IA**: pides una función/código y lo devuelve el modelo.
-  **Crea archivos con IA**: le das una instrucción y **guarda el resultado en disco** (archivo real).
-  **Estado real del sistema**: lee tu GPU (nvidia-smi), RAM, disco, OpenCode y modelos instalados.
-  **Analiza el proyecto real**: escanea los archivos reales del directorio.
-  **Genera informe de misión**: crea `informe_mision.md` real en disco.
-  **Cambio de modelo**: cicla modelos (Nemotron en OpenCode / `ollama:nemotron-3-ultra:cloud`).

## Stack técnico (moderno, para impresionar)
- **React 18 + Ink 5** (UI declarativa por componentes, renderizada en terminal)
- **Node.js ESM**
- Estado real con `useState/useEffect/useRef`, input de teclado en tiempo real (`useInput`)
- Ejecución real de procesos (`child_process.spawn`) → OpenCode / Ollama
- Lectura/escritura real de sistema de archivos (`fs`) y métricas del sistema (`nvidia-smi`)

## Ejecutar
```bash
cd /home/elseto/DAM2/interfaces/Nvidia_practica/demo
npm install  # solo la primera vez
npm start
# o
node mission-control.mjs
```

Controles: **↑↓** seleccionar · **Enter** confirmar · **Escribir** para prompts · **Esc** volver · **q** salir.

## Modelos
- Por defecto (verificado, funciona): `opencode/nemotron-3.5-lightning-free` (Nemotron vía OpenCode)
- También disponible: `opencode/big-pickle`, `opencode/nemotron-3.5-super-vl-free`
- **Ultra cloud (Ollama):** `ollama:nemotron-3-ultra:cloud` (seleccionable en el menú). Requiere login en Ollama y créditos cloud. Si devuelve 402, añade saldo en https://ollama.com/plans.

## Bonus
- `demo/mission_control.py` — TUI alternativa en Python/Rich.
- `demo/index.html` — versión web offline (entregable original). Abrir:
 ```bash
 google-chrome "/home/elseto/DAM2/interfaces/Nvidia_practica/demo/index.html"
 ```

# NVIDIA Nemotron 3 Ultra en OpenCode

Práctica de Interfaces / Herramientas de IA. Explica qué es Nemotron 3 Ultra y cómo se usa desde OpenCode, con una aplicación de terminal que conversa con un modelo Nemotron.

**La demo funciona con NVIDIA Nemotron a través de OpenCode.** Uso Nemotron 3.5 Lightning porque Nemotron 3 Ultra requiere créditos de pago. Ultra está integrado en el menú.

**Alumno:** Fabio Rieker · **Fecha:** 20 de diciembre de 2026

![Aplicación de terminal mostrando una respuesta del modelo](capturas/03_chat_nemotron_terminal.png)

## Entrega

| Qué | Dónde |
|---|---|
| Documento en PDF | [Entrega_Nemotron3Ultra_FabioRieker.pdf](Entrega_Nemotron3Ultra_FabioRieker.pdf) |
| Demo de terminal | [`demo/mission-control.mjs`](demo/mission-control.mjs) |
| Demo web | <https://nemotron3-ultra-opencode.vercel.app/demo/index.html> |

La demo de terminal habla con el modelo. La demo web es solo visual y no llama a ninguno.

## Ejecutar la demo de terminal

Funciona en Linux, macOS y Windows con WSL. Necesitas conexión a internet. **No hace falta cuenta, clave ni tarjeta gráfica**: el modelo predeterminado es gratuito y se ejecuta en la nube.

### 1. Instalar los requisitos

Instala [Node.js](https://nodejs.org) 18 o superior y después OpenCode:

```bash
npm install -g @opencode/cli
```

Comprueba que los dos responden con un número de versión:

```bash
node --version
opencode --version
```

### 2. Descargar el proyecto

```bash
git clone https://github.com/FabioRieker/nemotron3-ultra-opencode.git
cd nemotron3-ultra-opencode/demo
npm install
```

### 3. Arrancar

Desde la carpeta `demo`:

```bash
npm start
```

Tras unos segundos aparece este menú:

![Menú principal de la aplicación](capturas/01_menu_principal_terminal.png)

### 4. Probarla

1. Pulsa `1`, escribe una pregunta y pulsa `Enter`. La respuesta del modelo tarda unos segundos.
2. Pulsa `Esc` para volver al menú.
3. Pulsa `3` para ver los datos de tu equipo y los modelos detectados.
4. Vuelve con `Esc` y pulsa `5` para guardar un informe en `informe_mision.md`, en la raíz del proyecto. Sustituye al de ejemplo.
5. Vuelve con `Esc` y pulsa `q` para salir.

### Si algo falla

| Problema | Solución |
|---|---|
| `opencode: command not found` o `spawn opencode ENOENT` | OpenCode no está instalado o la terminal no lo encuentra. Repite el paso 1 y abre una terminal nueva |
| `Cannot find package 'ink'` | Ejecuta `npm install` dentro de la carpeta `demo` |
| `402 Payment Required` o `Add usage credits` | Has elegido Nemotron 3 Ultra sin créditos. Pulsa `6` hasta volver a `opencode/nemotron-3.5-lightning-free` |
| La pantalla se ve cortada | Agranda la ventana de la terminal a unas 40 líneas de alto |
| No aparece la GPU | Es normal sin una tarjeta NVIDIA. El chat funciona igual |

## Ver la demo web

Abre <https://nemotron3-ultra-opencode.vercel.app/demo/index.html>, o el archivo `demo/index.html` en tu navegador. No hay que instalar nada.

## Modelos

La opción `6` del menú cambia de modelo:

| Modelo | Estado |
|---|---|
| `opencode/nemotron-3.5-lightning-free` | Predeterminado. Gratuito y probado |
| `opencode/nemotron-3.5-super-vl-free` | Sin probar |
| `ollama/nemotron-3-ultra:cloud` | Requiere [Ollama](https://ollama.com) configurado en OpenCode, sesión iniciada y créditos |

No hubo créditos para usar Nemotron 3 Ultra, así que las respuestas de la demo y de las capturas son de Nemotron 3.5 Lightning, de la misma familia.

El código de las demos se generó en OpenCode con el modelo Big Pickle y se revisó después.

## Estructura

```text
entrega.md         Texto del documento
index.html         Documento en HTML, portada del sitio (entrega.html es una copia)
demo/              Aplicación de terminal y página web
capturas/          Capturas usadas en el documento
herramientas/      Plantilla y script que generan el HTML y el PDF
informe_mision.md  Ejemplo de informe creado con la opción 5
prueba_ia.md       Archivo creado por Nemotron 3.5 Lightning desde OpenCode
```

Para regenerar el documento después de editar `entrega.md`, ejecuta `./herramientas/generar.sh` (requiere pandoc y Google Chrome).

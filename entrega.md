---
title: "NVIDIA Nemotron 3 Ultra en OpenCode: qué es y demo práctica"
lang: es
---

## 1. Qué es

### 1.1 NVIDIA y su papel en la IA

NVIDIA diseña las GPU con las que se entrena y se ejecuta buena parte de los modelos de inteligencia artificial actuales. Además del hardware, ofrece software como CUDA y publica sus propios modelos. La familia Nemotron es su línea de modelos abiertos.

### 1.2 Nemotron 3 Ultra

Nemotron 3 Ultra es un modelo de lenguaje grande (LLM) que NVIDIA publicó el 4 de junio de 2026. Está pensado para razonamiento complejo, agentes que encadenan muchos pasos, uso de herramientas y análisis de textos muy largos.

| Característica | Valor |
|---|---|
| Parámetros | 550.000 millones en total, 55.000 millones activos |
| Arquitectura | LatentMoE: combina capas Mamba-2, mezcla de expertos (MoE) y atención |
| Contexto | Hasta 1 millón de tokens |
| Idiomas | 10, entre ellos el español |
| Hardware mínimo | 8 GPU H200, 16 GPU H100 u 8 GPU GB200, B200, GB300 o B300 |
| Licencia | OpenMDW 1.1 |

Table: Ficha de Nemotron 3 Ultra. Fuente: NVIDIA (2026).

Dos datos explican cómo funciona:

- **Mezcla de expertos.** El modelo tiene 550.000 millones de parámetros, pero solo usa unos 55.000 millones para cada token. Así conserva la capacidad de un modelo muy grande con un coste de cálculo menor.
- **Capas Mamba-2.** Procesan secuencias largas con menos coste que la atención clásica, lo que ayuda a manejar contextos de hasta un millón de tokens.

El hardware mínimo también deja claro que no se puede ejecutar en un ordenador personal. El portátil de esta práctica tiene una RTX 3050 con 4 GB de memoria, así que la única opción es usar el modelo a través de un servicio en la nube.

### 1.3 OpenCode

OpenCode es un agente de programación que se usa desde la terminal. Recibe una petición en lenguaje natural, la envía al modelo elegido y puede leer archivos, modificarlos y ejecutar comandos en el proyecto.

No incluye un modelo propio: se conecta a distintos proveedores, y cada modelo se identifica como `proveedor/modelo`. Por eso se puede cambiar de modelo sin cambiar la forma de trabajar.

### 1.4 Cómo encajan

1. **El usuario** escribe qué necesita.
2. **OpenCode** envía la petición y el contexto del proyecto al modelo.
3. **El modelo Nemotron** razona y responde, o pide usar una herramienta.
4. **OpenCode** ejecuta esa acción y muestra el resultado: texto, código o archivos.

## 2. Cómo se hizo la demo

**La demo funciona con NVIDIA Nemotron a través de OpenCode.** Uso Nemotron 3.5 Lightning porque Nemotron 3 Ultra requiere créditos de pago. Ultra está integrado en el menú.

### 2.1 Qué modelo se usó en cada parte

| Parte | Modelo | Resultado |
|---|---|---|
| Intento con Nemotron 3 Ultra | `ollama/nemotron-3-ultra:cloud` | Error 402: el servicio exige créditos de pago |
| Respuestas de la demo de terminal | `opencode/nemotron-3.5-lightning-free` | Funciona |
| Creación de `prueba_ia.md` | `opencode/nemotron-3.5-lightning-free` | Archivo creado |
| Código de las demos y primera versión del documento | `opencode/big-pickle` | Generado en OpenCode y revisado después |

Table: Modelos usados en la práctica.

Nemotron 3.5 Lightning es de la misma familia y tiene acceso gratuito. Con créditos, basta con elegir Ultra en la opción 6 del menú.

### 2.2 Uso de Nemotron desde OpenCode

Ver los modelos Nemotron disponibles y hacer una pregunta directa:

```bash
opencode models | grep -i nemotron

# Modelo gratuito, usado en la demo
opencode run -m opencode/nemotron-3.5-lightning-free "Hola"

# Nemotron 3 Ultra, requiere Ollama configurado y créditos
opencode run -m ollama/nemotron-3-ultra:cloud "Hola"
```

La demo de terminal ejecuta este mismo comando con cada pregunta. La práctica se hizo en Linux con OpenCode 2.5.1.

### 2.3 Problemas encontrados

| Problema | Causa | Solución |
|---|---|---|
| Nemotron 3 Ultra devolvía `402 Payment Required` | El modelo en la nube de Ollama necesita créditos | Usar Nemotron 3.5 Lightning y dejar Ultra como opción del menú |
| `npm start` fallaba con `ERR_INPUT_TYPE_NOT_ALLOWED` | El script usaba `--input-type=module`, que Node.js no admite al ejecutar un archivo | Quitar la opción: la extensión `.mjs` ya indica que es un módulo |
| La web mostraba valores negativos, como -131 % | La animación mezclaba dos relojes y calculaba un progreso menor que cero | Usar solo el reloj de `requestAnimationFrame` |
| La cabecera de la terminal aparecía repetida | El contenido era más alto que la ventana y quedaban restos de la pantalla anterior | Reducir la cabecera y limpiar la pantalla al cambiar de opción |

Table: Problemas y soluciones.

## 3. Qué hace la demo

### 3.1 Aplicación de terminal

Mission Control es una aplicación interactiva para la terminal, hecha con React 18 e Ink 5. Es la parte que habla con el modelo: cada petición ejecuta `opencode run` y muestra la respuesta.

| Opción | Qué hace |
|---|---|
| 1. Chat | Envía una pregunta al modelo y muestra su respuesta |
| 2. Generar código | Pide código al modelo a partir de una descripción |
| 3. Estado del sistema | Muestra GPU, memoria, disco, versiones y modelos detectados |
| 4. Analizar proyecto | Lista los archivos del proyecto con su tamaño |
| 5. Generar informe | Guarda `informe_mision.md` con los datos del equipo |
| 6. Cambiar modelo | Alterna entre los modelos Nemotron, incluido Ultra |
| 7. Animación | Muestra una animación de lanzamiento |
| 8. Salir | Cierra la aplicación |

Table: Opciones del menú.

![Menú principal de la aplicación de terminal.](capturas/01_menu_principal_terminal.png)

![Estado del sistema, con los modelos Nemotron que detecta OpenCode.](capturas/02_estado_sistema_terminal.png)

![Respuesta de Nemotron 3.5 Lightning a una pregunta escrita en la demo.](capturas/03_chat_nemotron_terminal.png)

![Informe generado y guardado en disco.](capturas/04_informe_generado_terminal.png)

### 3.2 Página web

La página resume los datos de Nemotron 3 Ultra con una red de partículas animada y contadores. Es un único archivo HTML sin dependencias, publicado en Vercel. **No llama a ningún modelo**: es una presentación visual, y por eso funciona aunque el ordenador esté apagado.

![Página web con los datos principales del modelo.](capturas/05_web_vista_inicial.png)

![Paneles explicativos de la página web.](capturas/06_web_panels.png)

## 4. Cómo ejecutar la demo

La demo de terminal funciona en Linux, macOS y Windows con WSL. Necesita conexión a internet, pero **no hace falta cuenta, clave ni tarjeta gráfica**: el modelo predeterminado es gratuito y se ejecuta en la nube.

**Paso 1. Instalar los requisitos.** Instalar Node.js 18 o superior desde <https://nodejs.org> y después OpenCode:

```bash
npm install -g @opencode/cli
```

Comprobar que los dos responden con un número de versión:

```bash
node --version
opencode --version
```

**Paso 2. Descargar el proyecto.**

```bash
git clone https://github.com/FabioRieker/nemotron3-ultra-opencode.git
cd nemotron3-ultra-opencode/demo
npm install
```

**Paso 3. Arrancar.** Desde la carpeta `demo`:

```bash
npm start
```

**Paso 4. Probarla.**

1. Pulsar `1`, escribir una pregunta y pulsar `Enter`. La respuesta tarda unos segundos.
2. Pulsar `Esc` para volver al menú.
3. Pulsar `3` para ver los datos del equipo y los modelos detectados.
4. Volver con `Esc` y pulsar `5` para guardar un informe en `informe_mision.md`.
5. Volver con `Esc` y pulsar `q` para salir.

| Si ocurre esto | Solución |
|---|---|
| `opencode: command not found` o `spawn opencode ENOENT` | Repetir el paso 1 y abrir una terminal nueva |
| `Cannot find package 'ink'` | Ejecutar `npm install` dentro de la carpeta `demo` |
| `Add usage credits` | Pulsar `6` hasta volver a `opencode/nemotron-3.5-lightning-free` |
| La pantalla se ve cortada | Agrandar la ventana a unas 40 líneas de alto |

Table: Problemas frecuentes al ejecutar la demo.

La demo web no necesita instalación: basta con abrir <https://nemotron3-ultra-opencode.vercel.app/demo/index.html>.

## 5. Conclusiones

La práctica muestra que OpenCode permite usar modelos Nemotron desde la terminal e integrarlos en una aplicación propia con muy poco código: basta con ejecutar un comando y leer su salida.

**Lo que mejor ha funcionado:**

- Cambiar de modelo solo requiere cambiar su identificador.
- El modelo no se limita a responder: a través de OpenCode también creó un archivo en el proyecto.

**Limitaciones:**

- No se ha podido evaluar la calidad de Nemotron 3 Ultra, porque no hubo acceso con créditos.
- La demo de terminal necesita conexión a internet y OpenCode configurado.
- El código generado por IA necesita revisión. Los contadores negativos y el fallo de `npm start` solo se detectaron al probar.

**Siguiente paso:** repetir las mismas preguntas con Nemotron 3 Ultra y comparar las respuestas con las de Nemotron 3.5 Lightning.

## 6. Referencias

NVIDIA. (2026). *NVIDIA-Nemotron-3-Ultra-550B-A55B-BF16* [Ficha del modelo]. Hugging Face. <https://huggingface.co/nvidia/NVIDIA-Nemotron-3-Ultra-550B-A55B-BF16>

Ollama. (s. f.). *OpenCode*. Recuperado el 20 de diciembre de 2026, de <https://docs.ollama.com/integrations/opencode>

# NVIDIA Nemotron 3 Ultra en OpenCode: qué es y demo práctica

**Asignatura:** Interfaces / Herramientas de IA (NVIDIA)  
**Alumno:** Fabio Rieker  
**Fecha:** 20 de diciembre de 2026  

---

## 2. ¿Qué es? (claro y riguroso)

### 2.1 ¿Qué es NVIDIA y cuál es su papel en la IA?
NVIDIA es una empresa tecnológica conocida por sus GPU (unidades de procesamiento gráfico) y por su plataforma de computación acelerada. En inteligencia artificial, su papel es clave porque:

- **Hardware:** diseña GPU y sistemas que aceleran el entrenamiento y la ejecución (inferencia) de modelos de IA.
- **Software/plataforma:** ofrece herramientas, librerías y frameworks (por ejemplo, el ecosistema CUDA y librerías de IA) que facilitan desarrollar y desplegar modelos.
- **Modelos y ecosistema:** publica modelos y recursos que permiten a desarrolladores integrar IA en aplicaciones reales.

En resumen: NVIDIA aporta tanto la infraestructura (cómputo) como parte del software y los modelos que hacen viable usar IA a escala.

### 2.2 ¿Qué es Nemotron 3 Ultra?
**NVIDIA Nemotron 3 Ultra** es un modelo de lenguaje grande (LLM) de NVIDIA. Está orientado a tareas de alto valor donde se necesita comprender instrucciones complejas y generar respuestas útiles, especialmente en contextos técnicos.

**¿Para qué sirve?**
- Asistir en programación (generar, explicar y refactorizar código).
- Resolver tareas de razonamiento y análisis paso a paso.
- Ayudar en flujos de trabajo técnicos (documentación, automatización, soporte a desarrollo).

**Puntos fuertes (a nivel cualitativo):**
- **Razonamiento:** capacidad para descomponer problemas y proponer soluciones estructuradas.
- **Programación:** generación de código y soporte a tareas de desarrollo.
- **Contexto:** diseñado para trabajar con instrucciones y material de entrada de cierta extensión. [VERIFICAR: tamaño exacto de la ventana de contexto].
- **Eficiencia:** orientado a ofrecer buen rendimiento dentro del ecosistema de NVIDIA. [VERIFICAR: cifras exactas de rendimiento/latencia].

**Casos de uso:**
- Prototipado rápido de interfaces y aplicaciones.
- Asistentes de programación integrados en herramientas de desarrollo.
- Generación de documentación técnica y guías paso a paso.
- Soporte a equipos técnicos en depuración y diseño de soluciones.

### 2.3 ¿Qué es OpenCode?
**OpenCode** es una herramienta/entorno de trabajo (agente/CLI) para desarrollo asistido por IA. Permite interactuar con modelos de lenguaje desde un flujo de trabajo centrado en código.

**¿Para qué se usa?**
- Generar y modificar código mediante prompts.
- Trabajar sobre un proyecto real (archivos, carpetas, comandos).
- Iterar rápido: pedir cambios, revisar resultados y volver a instruir al modelo.

**¿Cómo se conecta a modelos?**
- OpenCode se configura con un proveedor/modelo disponible.
- El usuario selecciona el modelo (en este caso, **NVIDIA Nemotron 3 Ultra**) y envía instrucciones.
- OpenCode gestiona el contexto de la conversación y aplica las acciones solicitadas (crear/editar archivos, ejecutar comandos, etc.) según las capacidades de la herramienta.

### 2.4 ¿Cómo encajan juntos?
El flujo de trabajo es el siguiente:

1. **Usuario** → define el objetivo y escribe un prompt (qué quiere construir).
2. **OpenCode** → recibe el prompt, lo envía al modelo seleccionado y orquesta las acciones sobre el proyecto.
3. **Nemotron 3 Ultra** → interpreta la instrucción, razona la solución y genera el contenido (código, estructura, texto).
4. **Resultado** → se crean archivos funcionales (documentación, HTML/CSS/JS) que el usuario puede ejecutar y presentar.

**¿Por qué esta combinación es útil?**
- Une un **modelo potente** (Nemotron 3 Ultra) con una **herramienta operativa** (OpenCode) que trabaja directamente sobre archivos reales.
- Reduce el tiempo de prototipado: de una idea a una demo funcional en minutos.
- Facilita un flujo reproducible: prompt → generación → revisión → entrega.

---

## 3. ¿Cómo hemos hecho la demo? (paso a paso reproducible)

### 3.1 Requisitos previos
- Sistema operativo: Linux (probado en entorno Linux; también funciona en macOS/Windows con ajustes menores).
- OpenCode instalado y funcionando (`opencode` disponible en el sistema).
- Acceso a un proveedor/modelo configurado en OpenCode que permita usar **NVIDIA Nemotron 3 Ultra**. [VERIFICAR: nombre exacto del proveedor/ID de modelo según la configuración local].
- Navegador web moderno (Chrome/Firefox/Edge) para abrir la demo.
- (Opcional, para PDF) `google-chrome`/`chromium` con modo headless, `wkhtmltopdf` o `pandoc`.

### 3.2 Configuración de Nemotron 3 Ultra en OpenCode
Ejemplo de configuración/selección (los identificadores pueden variar según la instalación):

```bash
# 1) Comprobar que OpenCode está instalado
opencode --version

# 2) Ver modelos disponibles (ejemplo; el comando puede variar según versión)
opencode models

# 3) Iniciar sesión de trabajo seleccionando el modelo
# Ejemplo genérico (ajustar al ID real del modelo en tu entorno):
opencode --model nvidia/nemotron-3-ultra
```

> Si el modelo se configura por archivo de configuración, se debe indicar el proveedor y el ID del modelo correspondiente a Nemotron 3 Ultra. [VERIFICAR: ruta/nombre exacto del archivo de configuración de OpenCode en la versión usada].

### 3.3 Preparación del entorno
```bash
# Crear carpeta de trabajo
mkdir -p Nvidia_practica/demo
cd Nvidia_practica

# (Opcional) Inicializar control de versiones
git init
```

### 3.4 Prompt exacto usado para generar la demo
El siguiente prompt se usó para generar la demo (contenido literal):

```text
Crea un único archivo demo/index.html (HTML+CSS+JS vanilla, sin dependencias externas, offline) llamado "NVIDIA Mission Control". Tema oscuro (#0f0f10/#1a1a1a) con acento rojo #D32F2F. Debe incluir: (1) hero con título "NVIDIA Mission Control", subtítulo sobre Nemotron 3 Ultra en OpenCode y badge "Powered by Nemotron 3 Ultra + OpenCode"; (2) fondo animado en <canvas> con red de partículas/nodos conectados en rojo sutil; (3) 4 tarjetas de métricas con contadores animados al cargar (ej. "1 Modelo", "1 Prompt", "< 3 min Demo", "100% Funcional"); (4) panel explicativo con secciones "Qué es", "Cómo se hizo", "Qué demuestra" con contenido real sobre NVIDIA Nemotron 3 Ultra usado a través de OpenCode; (5) botón "Lanzar demo" que dispare un efecto visual boom (pulso/onda/flash rojo) y reinicie contadores; (6) diseño responsive y aspecto profesional. Incluye este prompt como comentario HTML al inicio.
```

### 3.5 Incidencias realistas encontradas y cómo se resolvieron

**Incidencia 1 — Selección/identificador del modelo en OpenCode**
- *Síntoma:* al intentar lanzar el flujo, el ID de modelo no coincidía con el esperado en la configuración local.
- *Causa probable:* el nombre/ID del modelo depende del proveedor y de la configuración de OpenCode.
- *Solución:* listar los modelos disponibles (`opencode models`) y seleccionar el ID exacto correspondiente a Nemotron 3 Ultra. Se dejó el comando con placeholder/ejemplo en la documentación para evitar un ID incorrecto.

**Incidencia 2 — Ajuste de animación para el efecto "boom" en el canvas**
- *Síntoma:* el efecto de pulso inicial no se percibía lo suficiente al abrir la página.
- *Causa probable:* parámetros de distancia/velocidad de partículas demasiado conservadores.
- *Solución:* se añadió una función de pulso (`__pulseNetwork`) que aumenta temporalmente la distancia de conexión y la velocidad de partículas, y se dispara al cargar y al pulsar el botón "Lanzar demo". También se reinician los contadores para reforzar el efecto visual.

---

## 4. ¿Qué hacemos en esta demo? (qué se muestra y por qué impresiona)

### 4.1 Objetivo de la demo
Mostrar, de forma técnica y real, cómo **NVIDIA Nemotron 3 Ultra** usado a través de **OpenCode** puede integrarse en una herramienta funcional que el usuario maneja en vivo. La demo principal es una **app de terminal INTERACTIVA** (no pasiva): el usuario escribe prompts, el modelo responde en tiempo real y la app ejecuta acciones reales sobre el sistema.

### 4.2 ¿Qué hace la demo? (versión principal — Mission Control interactivo, React + Ink)
**Archivo:** `demo/mission-control.mjs` · **Stack:** React 18 + Ink 5 (React para CLI) + Node.js ESM + `child_process` + `fs`.

**Acciones reales e interactivas (menú):**
-  **Chat en vivo con Nemotron (REAL):** el usuario escribe una pregunta y se ejecuta `opencode run -m <modelo> "<prompt>"`; la respuesta se muestra en la TUI.
-  **Generar código con IA (REAL):** el usuario pide código y el modelo lo genera en vivo.
-  **Crear archivo con IA (REAL):** el usuario da instrucción y nombre de archivo; la respuesta se **guarda en disco** automáticamente.
-  **Estado real del sistema/GPU:** lee `nvidia-smi`, RAM, disco, versión de OpenCode y modelos Nemotron detectados.
-  **Analizar proyecto real:** escanea y lista los archivos reales del directorio de la práctica.
-  **Generar informe de misión (REAL):** crea `informe_mision.md` en disco con datos reales del entorno.
-  **Cambiar modelo:** permite alternar modelos (Nemotron vía OpenCode y opción `ollama:nemotron-3-ultra:cloud`).

**Por qué impresiona a nivel técnico:** UI declarativa con componentes React en terminal, estado con hooks (`useState/useEffect/useRef`), input de teclado en tiempo real (`useInput`), spawn de procesos reales, lectura/escritura de archivos y métricas del sistema.

**Versión web (entregable):** `demo/index.html` (HTML/CSS/JS vanilla, offline, un solo archivo) con canvas de partículas y botón "Lanzar demo".

### 4.2.1 ¿La web desplegada habla con la IA?

**No.** La versión web (`demo/index.html`, publicada en Vercel) es una demo **visual y offline**: no realiza llamadas al modelo. Funciona con el PC apagado porque es contenido estático servido por Vercel. La parte que **sí habla con Nemotron de verdad** es la **demo TUI** (`demo/mission-control.mjs`): ejecuta `opencode run -m <modelo> "<prompt>"` desde la terminal y muestra la respuesta real del modelo. Por eso la TUI necesita el ordenador encendido y con OpenCode configurado, mientras que la web solo necesita internet para verse.

### 4.3 ¿Qué demuestra del modelo?
- **Uso real (no simulado):** la app invoca al modelo y muestra su salida real.
- **Interacción bidireccional:** el usuario decide qué pedir y obtiene resultados útiles (texto, código, archivos).
- **Integración herramienta+modelo:** OpenCode actúa como puente operativo entre prompt y acciones sobre el proyecto.
- **Utilidad práctica:** sirve como consola de trabajo para consultar, generar y documentar.

### 4.4 Guion de presentación (2-3 minutos)

**Minuto 0:00 – 0:30 (Contexto)**
- "Esta práctica muestra NVIDIA Nemotron 3 Ultra usado a través de OpenCode. No es una demo pasiva: es una app interactiva que ejecuta el modelo de verdad."
- Mostrar el flujo: usuario → OpenCode → Nemotron 3 Ultra → resultado.

**Minuto 0:30 – 1:45 (Demo en vivo — interacción real)**
- Ejecutar `node demo/mission-control.mjs` (o `npm start` en `demo/`).
- Opción 3 del menú: mostrar **estado real de GPU/sistema**; opción 4: **archivos reales**.
- Opción 1: escribir un prompt (ej. "Explica en 2 líneas qué es Nemotron 3 Ultra") y mostrar la **respuesta real** del modelo.
- Opción 5: generar `informe_mision.md` y abrirlo para probar que se guardó en disco.

**Minuto 1:45 – 2:30 (Cierre)**
- Conclusión: Nemotron + OpenCode permiten construir herramientas interactivas útiles, no solo maquetas.
- Limitaciones: Ultra cloud requiere login/créditos (402 sin saldo en la prueba); las specs exactas del modelo se marcan [VERIFICAR].

---

## 5. Resultado y conclusiones

### 5.1 Qué se consiguió
- Un documento de entrega completo (Markdown + HTML imprimible + PDF).
- Una demo funcional "NVIDIA Mission Control" en un único archivo `demo/index.html`.
- Un flujo reproducible documentado (requisitos, configuración, prompt, incidencias y soluciones).

### 5.2 Ventajas observadas de Nemotron 3 Ultra + OpenCode
- **Velocidad de prototipado:** de la instrucción al resultado en poco tiempo.
- **Flujo integrado:** el modelo trabaja dentro de un entorno orientado a archivos y proyectos.
- **Resultado utilizable:** la salida no es solo texto, sino código ejecutable.
- **Buena alineación con requisitos:** se respetaron restricciones (un solo archivo, offline, color rojo, contenido explicativo).

### 5.3 Limitaciones encontradas (honestas)
- **Verificabilidad de specs:** sin acceso a una ficha técnica confirmada en el momento, no se deben afirmar parámetros/benchmarks exactos (se marcó [VERIFICAR]).
- **Dependencia del prompt:** la calidad del resultado depende de lo claro y específico que sea el prompt.
- **Revisión humana necesaria:** siempre conviene probar, ajustar detalles visuales y validar el contenido.
- **Variabilidad del entorno:** el ID/configuración del modelo en OpenCode puede variar según instalación.

### 5.4 Posibles mejoras
- Añadir capturas reales de la ejecución en OpenCode y de la demo.
- Conectar la demo a datos reales (por ejemplo, métricas de ejecución) si el entorno lo permite.
- Incluir una versión con tests/checks automáticos básicos (lint/validación HTML).
- Ampliar la demo con una segunda vista (ej. "historial de prompts") manteniendo el diseño.

---

## 6. Anexo

### 6.1 Prompt usado (texto completo)
```text
Crea un único archivo demo/index.html (HTML+CSS+JS vanilla, sin dependencias externas, offline) llamado "NVIDIA Mission Control". Tema oscuro (#0f0f10/#1a1a1a) con acento rojo #D32F2F. Debe incluir: (1) hero con título "NVIDIA Mission Control", subtítulo sobre Nemotron 3 Ultra en OpenCode y badge "Powered by Nemotron 3 Ultra + OpenCode"; (2) fondo animado en <canvas> con red de partículas/nodos conectados en rojo sutil; (3) 4 tarjetas de métricas con contadores animados al cargar (ej. "1 Modelo", "1 Prompt", "< 3 min Demo", "100% Funcional"); (4) panel explicativo con secciones "Qué es", "Cómo se hizo", "Qué demuestra" con contenido real sobre NVIDIA Nemotron 3 Ultra usado a través de OpenCode; (5) botón "Lanzar demo" que dispare un efecto visual boom (pulso/onda/flash rojo) y reinicie contadores; (6) diseño responsive y aspecto profesional. Incluye este prompt como comentario HTML al inicio.
```

### 6.2 Comandos usados
```bash
# Preparación
mkdir -p Nvidia_practica/demo
cd Nvidia_practica

# (Ejemplo) Selección del modelo en OpenCode
opencode --version
opencode models
opencode --model nvidia/nemotron-3-ultra

# Generación de archivos (realizada con OpenCode / asistente IA)
# - entrega.md
# - entrega.html
# - demo/index.html
# - demo/README.md

# Generación del PDF (método usado: Google Chrome headless)
google-chrome --headless --disable-gpu --no-sandbox \
 --print-to-pdf="Entrega_Nemotron3Ultra_FabioRieker.pdf" \
 --no-pdf-header-footer \
 "file:///$(pwd)/entrega.html"

# Verificación
ls -la
xdg-open demo/index.html
```

### 6.3 Capturas (reales: terminal y web)

Capturas tomadas directamente del entorno real. Las de terminal son la TUI interactiva en ejecución (kitty + Xvfb, tema oscuro con acento rojo); las de web son `demo/index.html` abierto en Chrome headless. No son montajes.

**Terminal - Captura 1 - Menú principal de Mission Control**
![Terminal - Menú principal de Mission Control](capturas/01_menu_principal_terminal.png)

**Terminal - Captura 2 - Estado real del sistema y modelos (opción 3)**
![Terminal - Estado real del sistema y modelos](capturas/02_estado_sistema_terminal.png)

**Terminal - Captura 3 - Chat real con Nemotron vía OpenCode (opción 1)**
![Terminal - Chat real con Nemotron](capturas/03_chat_nemotron_terminal.png)

**Terminal - Captura 4 - Informe de misión generado en disco (opción 5)**
![Terminal - Informe de misión generado](capturas/04_informe_generado_terminal.png)

**Web - Captura 5 - Vista inicial de Mission Control (dashboard con métricas)**
![Web - Vista inicial de Mission Control](capturas/05_web_vista_inicial.png)

**Web - Captura 6 - Paneles explicativos (Qué es / Cómo se hizo / Qué demuestra)**
![Web - Paneles explicativos](capturas/06_web_panels.png)


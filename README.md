# NVIDIA Nemotron 3 Ultra en OpenCode

Práctica de Interfaces / Herramientas de IA. Explica qué es Nemotron 3 Ultra y cómo se usa desde OpenCode, con una aplicación de terminal que conversa con un modelo Nemotron.

**Alumno:** Fabio Rieker · **Fecha:** 20 de diciembre de 2026

![Aplicación de terminal mostrando una respuesta del modelo](capturas/03_chat_nemotron_terminal.png)

## Entrega

| Qué | Dónde |
|---|---|
| Documento en PDF | [Entrega_Nemotron3Ultra_FabioRieker.pdf](Entrega_Nemotron3Ultra_FabioRieker.pdf) |
| Documento en la web | <https://nemotron3-ultra-opencode.vercel.app> |
| Demo de terminal | [`demo/mission-control.mjs`](demo/mission-control.mjs) |
| Demo web | <https://nemotron3-ultra-opencode.vercel.app/demo/index.html> |

La demo de terminal habla con el modelo. La demo web es solo visual y no llama a ninguno.

## Probar la demo de terminal

Necesitas Node.js 18 o superior y [OpenCode](https://opencode.ai) instalado y configurado.

```bash
git clone https://github.com/FabioRieker/nemotron3-ultra-opencode.git
cd nemotron3-ultra-opencode/demo
npm install
npm start
```

Prueba rápida:

1. Pulsa `3` para ver tu GPU, la memoria y los modelos detectados. Vuelve con `Esc`.
2. Pulsa `1`, escribe una pregunta y pulsa `Enter` para recibir la respuesta del modelo.
3. Pulsa `5` para guardar `informe_mision.md` en la raíz del proyecto.

En el menú puedes usar las flechas y `Enter`, o los números del `1` al `8`. Con `q` sales.

## Modelos

| Modelo | Estado |
|---|---|
| `opencode/nemotron-3.5-lightning-free` | Predeterminado. Gratuito y probado |
| `opencode/nemotron-3.5-super-vl-free` | Disponible en la opción 6, sin probar |
| `ollama/nemotron-3-ultra:cloud` | Disponible en la opción 6. Requiere sesión y créditos en Ollama |

Sin créditos, Nemotron 3 Ultra devuelve `402 Payment Required`. Por eso las respuestas de la demo y de las capturas son de Nemotron 3.5 Lightning, de la misma familia.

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

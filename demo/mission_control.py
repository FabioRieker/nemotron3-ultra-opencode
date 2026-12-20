#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
NVIDIA Mission Control — Terminal Demo (BOOM)
Generada como demo para la práctica:
 "NVIDIA Nemotron 3 Ultra en OpenCode: qué es y demo práctica"
Alumno: Fabio Rieker | Fecha: 20 de diciembre de 2026
Color principal: rojo #D32F2F

PROMPT USADO PARA GENERAR ESTA DEMO (idea base, refinada en OpenCode):
"Crea una demo técnica tipo TUI en Python con Rich (sin dependencias externas
extra) llamada 'NVIDIA Mission Control'. Tema oscuro con acento rojo #D32F2F.
Debe mostrar: arranque animado tipo sistema, banner, métricas animadas, paneles
'Qué es / Cómo se hizo / Qué demuestra' sobre NVIDIA Nemotron 3 Ultra usado a
través de OpenCode, un flujo visual Usuario->OpenCode->Nemotron 3 Ultra->Resultado,
una simulación de generación en vivo y un momento 'boom' con efecto visual rojo.
Debe ejecutarse con python3 demo/mission_control.py."

Nota: pensado para ejecutarse offline. Solo requiere Python 3 + rich (instalado).
"""

from __future__ import annotations

import math
import random
import shutil
import sys
import time
from dataclasses import dataclass

from rich import box
from rich.align import Align
from rich.console import Console, Group
from rich.layout import Layout
from rich.live import Live
from rich.panel import Panel
from rich.progress import BarColumn, Progress, SpinnerColumn, TextColumn
from rich.rule import Rule
from rich.style import Style
from rich.table import Table
from rich.text import Text

RED = "#D32F2F"
RED2 = "#FF5252"
DARK = "#0f0f10"
DIM = "#b0b0b0"
WHITE = "#f2f2f2"
GREEN = "#66bb6a"

console = Console()


def rgb_flash(t: float) -> str:
 # pulse between dark red and bright red
 v = (math.sin(t) + 1) / 2
 r = int(120 + 135 * v)
 g = int(20 + 30 * (1 - v))
 b = int(20 + 30 * (1 - v))
 return f"#{r:02x}{g:02x}{b:02x}"


BANNER = r"""
███╗  ██╗██╗  ██╗██╗██████╗ ██╗ █████╗    ███╗  ███╗██╗███████╗███████╗██╗ ██████╗ ███╗  ██╗
████╗  ██║██║  ██║██║██╔══██╗██║██╔══██╗   ████╗ ████║██║██╔════╝██╔════╝██║██╔═══██╗████╗  ██║
██╔██╗ ██║██║  ██║██║██║  ██║██║███████║   ██╔████╔██║██║███████╗███████╗██║██║  ██║██╔██╗ ██║
██║╚██╗██║╚██╗ ██╔╝██║██║  ██║██║██╔══██║   ██║╚██╔╝██║██║╚════██║╚════██║██║██║  ██║██║╚██╗██║
██║ ╚████║ ╚████╔╝ ██║██████╔╝██║██║  ██║   ██║ ╚═╝ ██║██║███████║███████║██║╚██████╔╝██║ ╚████║
╚═╝  ╚═══╝  ╚═══╝  ╚═╝╚═════╝ ╚═╝╚═╝  ╚═╝   ╚═╝    ╚═╝╚═╝╚══════╝╚══════╝╚═╝ ╚═════╝ ╚═╝  ╚═══╝
 ██████╗ ██████╗ ███╗  ██╗████████╗██████╗  ██████╗ ██╗
 ██╔════╝██╔═══██╗████╗  ██║╚══██╔══╝██╔══██╗██╔═══██╗██║
 ██║    ██║  ██║██╔██╗ ██║  ██║  ██████╔╝██║  ██║██║
 ██║    ██║  ██║██║╚██╗██║  ██║  ██╔══██╗██║  ██║██║
 ╚██████╗╚██████╔╝██║ ╚████║  ██║  ██║  ██║╚██████╔╝███████╗
 ╚═════╝ ╚═════╝ ╚═╝  ╚═══╝  ╚═╝  ╚═╝  ╚═╝ ╚═════╝ ╚══════╝
""".strip("\n")


def make_banner(color: str = RED) -> Panel:
 t = Text(BANNER, style=Style(color=color, bold=True))
 subtitle = Text.assemble(
 ("  NVIDIA Nemotron 3 Ultra ", f"bold {WHITE}"),
 ("×", f"bold {color}"),
 (" OpenCode  ", f"bold {WHITE}"),
 ("·  Mission Control Demo", DIM),
 )
 return Panel(
 Align.center(Group(t, Text(""), subtitle)),
 border_style=color,
 box=box.DOUBLE,
 padding=(0, 1),
 )


def boot_sequence() -> None:
 console.clear()
 steps = [
 "Inicializando entorno OpenCode...",
 "Cargando perfil de modelo: NVIDIA Nemotron 3 Ultra...",
 "Conectando pipeline Usuario → OpenCode → Modelo...",
 "Preparando módulos de interfaz (tui/render/metrics)...",
 "Verificando demo: NVIDIA Mission Control...",
 "Armando efecto BOOM...",
 ]
 with Progress(
 SpinnerColumn(style=RED),
 TextColumn("[bold #f2f2f2]{task.description}"),
 BarColumn(bar_width=None, complete_style=RED, finished_style=RED2, pulse_style=RED),
 TextColumn("[#b0b0b0]{task.percentage:>3.0f}%"),
 console=console,
 transient=False,
 ) as progress:
 tasks = []
 for s in steps:
 tasks.append(progress.add_task(s, total=100))
 for i, task in enumerate(tasks):
 while not progress.finished or progress.tasks[i].completed < 100:
 advance = random.randint(4, 18)
 progress.update(task, advance=advance)
 time.sleep(0.05)
 if progress.tasks[i].completed >= 100:
 progress.update(task, completed=100)
 break
 time.sleep(0.08)
 console.print()
 ok = Text("  SISTEMA LISTO — LANZANDO MISSION CONTROL", style=f"bold {RED2}")
 console.print(ok)
 time.sleep(0.6)


def metric_panel(model_n: int, prompt_n: int, mins: int, pct: int, pulse: bool = False) -> Panel:
 border = rgb_flash(time.time() * 6) if pulse else RED
 table = Table.grid(expand=True, padding=(0, 1))
 table.add_column(justify="center", ratio=1)
 table.add_column(justify="center", ratio=1)
 table.add_column(justify="center", ratio=1)
 table.add_column(justify="center", ratio=1)

 def cell(value: str, label: str, note: str) -> Panel:
 return Panel(
 Align.center(Group(
 Text(value, style=f"bold {RED2}"),
 Text(label, style=f"bold {WHITE}"),
 Text(note, style=DIM),
 )),
 box=box.ROUNDED,
 border_style="#6b1a1a",
 padding=(0, 0),
 )

 table.add_row(
 cell(str(model_n), "MODELO IA", "Nemotron 3 Ultra"),
 cell(str(prompt_n), "PROMPT", "instrucción principal"),
 cell(f"< {mins} min", "DEMO", "idea → resultado"),
 cell(f"{pct}%", "FUNCIONAL", "lista para presentar"),
 )
 return Panel(table, title="[bold #f2f2f2]MÉTRICAS EN VIVO[/]", border_style=border, box=box.HEAVY, padding=(0, 0))


def flow_panel(active: int = 3) -> Panel:
 # active index: 0 usuario,1 opencode,2 modelo,3 resultado
 nodes = [
 ("USUARIO", "Define objetivo\ny prompt"),
 ("OPENCODE", "Orquesta la\npetición"),
 ("NEMOTRON 3 ULTRA", "Razona y\ngenera código"),
 ("RESULTADO", "Demo funcional\n+ entrega"),
 ]
 table = Table.grid(expand=True, padding=(0, 0))
 for _ in range(7):
 table.add_column(justify="center")
 cols = []
 for i, (title, desc) in enumerate(nodes):
 is_active = i == active
 style = Style(color=WHITE, bgcolor="#5a1010", bold=True) if is_active else Style(color=WHITE, bold=True)
 border = RED2 if is_active else "#5a1a1a"
 p = Panel(
 Align.center(Text(f"{title}\n", style=style) + Text(desc, style=DIM)),
 border_style=border,
 box=box.HEAVY if is_active else box.ROUNDED,
 padding=(0, 1),
 )
 cols.append(p)
 if i < len(nodes) - 1:
 cols.append(Align.center(Text("", style=f"bold {RED2}"), vertical="middle"))
 table.add_row(*cols)
 return Panel(table, title="[bold #f2f2f2]FLUJO DE TRABAJO[/]", border_style=RED, box=box.HEAVY)


def info_panel() -> Panel:
 t = Table.grid(expand=True, padding=(0, 1))
 t.add_column(ratio=1)
 t.add_column(ratio=1)
 t.add_column(ratio=1)

 def block(tag: str, title: str, body: str, bullets: list[str]) -> Panel:
 g = []
 g.append(Text(tag, style=f"bold {RED2}"))
 g.append(Text(title, style=f"bold {WHITE}"))
 g.append(Text(""))
 g.append(Text(body, style="#d6d6d6"))
 g.append(Text(""))
 for b in bullets:
 g.append(Text(f"■ {b}", style="#d0d0d0"))
 return Panel(Group(*g), border_style="#6b1a1a", box=box.ROUNDED, padding=(1, 1))

 t.add_row(
 block(
 "01 · QUÉ ES",
 "Nemotron 3 Ultra + OpenCode",
 "Nemotron 3 Ultra es un LLM de NVIDIA para tareas de razonamiento y programación. OpenCode es la herramienta que conecta el prompt con el modelo y el proyecto real.",
 [
 "NVIDIA aporta plataforma y ecosistema de IA.",
 "El modelo interpreta instrucciones técnicas.",
 "OpenCode ejecuta el flujo sobre archivos.",
 ],
 ),
 block(
 "02 · CÓMO SE HIZO",
 "De un prompt a un producto",
 "Se definió el objetivo, se escribió un prompt claro y se generó la demo iterando desde OpenCode hasta obtener un resultado funcional y presentable.",
 [
 "Objetivo: demo con efecto boom.",
 "Generación guiada por prompt.",
 "Validación y ajustes finales.",
 ],
 ),
 block(
 "03 · QUÉ DEMUESTRA",
 "Utilidad técnica real",
 "La combinación modelo + herramienta acelera prototipos de interfaz y entrega técnica con una experiencia visual impactante.",
 [
 "Comprensión de instrucciones.",
 "Generación rápida de solución.",
 "Resultado útil para presentar.",
 ],
 ),
 )
 return Panel(t, title="[bold #f2f2f2]QUÉ DEMUESTRA ESTA DEMO[/]", border_style=RED, box=box.HEAVY)


def log_panel(lines: list[str], pulse: bool = False) -> Panel:
 border = rgb_flash(time.time() * 8) if pulse else "#8a2020"
 text = Text()
 for i, line in enumerate(lines[-14:]):
 prefix = "▶ " if i == len(lines[-14:]) - 1 else "• "
 style = f"bold {RED2}" if i == len(lines[-14:]) - 1 else "#d8d8d8"
 text.append(prefix + line + "\n", style=style)
 return Panel(
 text,
 title="[bold #f2f2f2]CONSOLA DE GENERACIÓN (NEMOTRON 3 ULTRA)[/]",
 border_style=border,
 box=box.HEAVY,
 padding=(0, 1),
 )


def header_panel(pulse: bool = False) -> Panel:
 color = rgb_flash(time.time() * 5) if pulse else RED
 badge = Text.assemble(
 ("  ● ", color),
 ("POWERED BY NEMOTRON 3 ULTRA + OPENCODE", f"bold {WHITE}"),
 ("  ●  ", color),
 )
 meta = Text("Alumno: Fabio Rieker  |  Fecha: 20 de diciembre de 2026  |  Asignatura: Interfaces / Herramientas de IA (NVIDIA)", style=DIM)
 return Panel(Align.center(Group(badge, meta)), border_style=color, box=box.ROUNDED)


def boom_particles(width: int, height: int, t: float) -> Text:
 # simple particle burst around center
 chars = " .:-=+*#%@"
 center_x = width // 2
 center_y = height // 2
 grid = [[" " for _ in range(width)] for _ in range(height)]
 random.seed(int(t * 10))
 for _ in range(220):
 angle = random.random() * math.pi * 2
 radius = random.random() * (min(width // 2, height - 1)) * (0.3 + 0.7 * ((math.sin(t * 3) + 1) / 2))
 x = int(center_x + math.cos(angle) * radius * 2)
 y = int(center_y + math.sin(angle) * radius * 0.6)
 if 0 <= x < width and 0 <= y < height:
 grid[y][x] = random.choice(chars[3:])
 # force center word
 msg = "  B O O M  "
 start = max(0, center_x - len(msg) // 2)
 y = center_y
 if 0 <= y < height:
 for i, ch in enumerate(msg):
 x = start + i
 if 0 <= x < width:
 grid[y][x] = ch
 out = "\n".join("".join(row) for row in grid)
 return Text(out, style=f"bold {RED2}")


def boom_screen() -> None:
 console.clear()
 w = min(shutil.get_terminal_size((100, 30)).columns, 120)
 h = 18
 end = time.time() + 2.2
 with Live(console=console, refresh_per_second=20, screen=False) as live:
 while time.time() < end:
 t = time.time()
 color = rgb_flash(t * 10)
 particles = boom_particles(w, h, t)
 panel = Panel(
 Align.center(particles),
 title=f"[bold {WHITE}]NVIDIA MISSION CONTROL[/]",
 subtitle=f"[bold {color}]NEMOTRON 3 ULTRA + OPENCODE[/]",
 border_style=color,
 box=box.DOUBLE,
 padding=(0, 0),
 )
 live.update(panel)
 time.sleep(0.05)
 console.print()
 console.print(Align.center(Text("DEMO LANZADA CON ÉXITO", style=f"bold {WHITE} on {RED}")))
 console.print()
 time.sleep(0.4)


def build_layout() -> Layout:
 layout = Layout()
 layout.split_column(
 Layout(name="banner", size=13),
 Layout(name="header", size=3),
 Layout(name="metrics", size=7),
 Layout(name="middle", size=10),
 Layout(name="info", size=16),
 Layout(name="footer", size=3),
 )
 layout["middle"].split_row(Layout(name="flow", ratio=2), Layout(name="log", ratio=1))
 return layout


def main() -> int:
 boot_sequence()
 boom_screen()

 layout = build_layout()
 logs = [
 "Prompt recibido: crear demo 'NVIDIA Mission Control' con efecto boom.",
 "Analizando requisitos: tema oscuro, acento rojo #D32F2F, offline.",
 "Diseñando layout: banner + métricas + flujo + paneles explicativos.",
 "Generando módulos de UI (TUI) con Rich...",
 "Inyectando contenido real de la práctica (qué es / cómo / demuestra).",
 "Aplicando animaciones de arranque y métricas en vivo...",
 "Activando efecto BOOM (pulso rojo + burst)...",
 "Validando ejecución local: python3 demo/mission_control.py",
 "Demo lista para presentación al profesor.",
 ]

 start = time.time()
 duration = 10.0
 with Live(layout, console=console, refresh_per_second=12, screen=False) as live:
 tick = 0
 shown_logs: list[str] = []
 while True:
 elapsed = time.time() - start
 p = min(elapsed / duration, 1.0)
 pulse = (elapsed % 2.0) < 0.25

 # metrics animate
 model_n = 1 if p > 0.05 else 0
 prompt_n = 1 if p > 0.15 else 0
 mins = 3 if p > 0.25 else 0
 pct = int(100 * min(max((p - 0.1) / 0.8, 0), 1))

 # logs reveal
 target_logs = 1 + int(p * (len(logs) - 1))
 shown_logs = logs[:target_logs]

 # flow active
 active = min(3, int(p * 4))

 layout["banner"].update(make_banner(rgb_flash(time.time() * 4) if pulse else RED))
 layout["header"].update(header_panel(pulse=pulse))
 layout["metrics"].update(metric_panel(model_n, prompt_n, mins, pct, pulse=pulse))
 layout["flow"].update(flow_panel(active=active))
 layout["log"].update(log_panel(shown_logs, pulse=pulse))
 layout["info"].update(info_panel())
 footer = Text.assemble(
 ("  ", f"bold {GREEN}"),
 ("Demo lista. ", f"bold {WHITE}"),
 ("Tecnología: ", DIM),
 ("NVIDIA Nemotron 3 Ultra usado a través de OpenCode", f"bold {RED2}"),
 ("  |  ", DIM),
 ("Ctrl+C para salir", DIM),
 )
 layout["footer"].update(Panel(Align.center(footer), border_style=RED, box=box.ROUNDED))

 if p >= 1.0:
 # hold final frame a bit
 for _ in range(20):
 pulse2 = (_ % 6) < 2
 layout["banner"].update(make_banner(rgb_flash(time.time() * 6) if pulse2 else RED))
 layout["header"].update(header_panel(pulse=pulse2))
 layout["metrics"].update(metric_panel(1, 1, 3, 100, pulse=pulse2))
 layout["flow"].update(flow_panel(active=3))
 layout["log"].update(log_panel(logs, pulse=pulse2))
 live.update(layout)
 time.sleep(0.1)
 break
 tick += 1
 time.sleep(0.08)

 console.print()
 console.print(Rule(style=RED))
 console.print(Align.center(Text("NVIDIA Mission Control — Demo finalizada", style=f"bold {WHITE}")))
 console.print(Align.center(Text("Modelo: NVIDIA Nemotron 3 Ultra  ·  Herramienta: OpenCode  ·  Alumno: Fabio Rieker", style=DIM)))
 console.print(Rule(style=RED))
 return 0


if __name__ == "__main__":
 try:
 raise SystemExit(main())
 except KeyboardInterrupt:
 console.print("\n[bold #D32F2F]Demo interrumpida por el usuario.[/]")
 raise SystemExit(130)

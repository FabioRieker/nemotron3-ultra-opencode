#!/usr/bin/env node
/**
 * NVIDIA Mission Control — INTERACTIVE TUI (real, hace cosas)
 * Stack: React 18 + Ink 5 + Node.js ESM (sin deps extra)
 * Práctica: "NVIDIA Nemotron 3 Ultra en OpenCode: qué es y demo práctica"
 * Alumno: Fabio Rieker | Fecha: 20 de diciembre de 2026
 * Acento: rojo #D32F2F
 *
 * Qué hace de verdad:
 * - Muestra estado real del sistema (GPU, Node, OpenCode, modelos)
 * - Permite chatear con Nemotron (ejecuta `opencode run` REAL y muestra respuesta)
 * - Genera un informe de misión real en disco (Markdown)
 * - Analiza los archivos reales del proyecto
 * - Todo interactivo desde teclado
 */
import React, {useState, useEffect, useRef} from 'react';
import {render, Box, Text, useApp, useInput, useStdout} from 'ink';
import Gradient from 'ink-gradient';
import BigText from 'ink-big-text';
import Spinner from 'ink-spinner';
import {spawn, execSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import {fileURLToPath} from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, '..');

const RED = '#D32F2F';
const RED2 = '#FF6B6B';
const DIM = '#888888';
const WHITE = '#F2F2F2';
const GREEN = '#66BB6A';
const YELLOW = '#FFD54F';
const CYAN = '#4DD0E1';

const CWD = PROJECT_ROOT; // raíz del proyecto (para análisis/informes)
const DEFAULT_MODEL = 'opencode/nemotron-3.5-lightning-free'; // Nemotron real verificado en este entorno
const ULTRA_MODEL = 'nemotron-3-ultra:cloud (Ollama, requiere login+créditos)';

const sleep = (ms) => new Promise(r => setTimeout(r, ms));

function useTicker(interval = 80) {
 const [tick, setTick] = useState(0);
 useEffect(() => {
 const t = setInterval(() => setTick(v => v + 1), interval);
 return () => clearInterval(t);
 }, [interval]);
 return tick;
}

function safe(cmd) {
 try { return execSync(cmd, {encoding: 'utf8', timeout: 6000, stdio: ['pipe','pipe','pipe']}).trim(); }
 catch (e) { return (e.stdout || e.stderr || '').toString().trim().slice(0, 400); }
}

function getSystemInfo() {
 const gpu = safe("nvidia-smi --query-gpu=name,memory.total,driver_version --format=csv,noheader 2>/dev/null") || 'No detectada';
 const node = process.version;
 const npm = safe('npm -v');
 const opencodeVer = safe('opencode --version');
 const ollamaList = safe("ollama list 2>/dev/null | head -5");
 const models = safe("opencode models 2>/dev/null | grep -i nemotron | head -10");
 const mem = safe("free -h | head -2");
 const disk = safe("df -h . | tail -1");
 const user = os.userInfo().username;
 const host = os.hostname();
 return {gpu, node, npm, opencodeVer, ollamaList, models, mem, disk, user, host};
}

function getProjectFiles() {
 function walk(dir, depth=0, acc=[]) {
 if (depth > 3) return acc;
 let items = [];
 try { items = fs.readdirSync(dir, {withFileTypes: true}); } catch { return acc; }
 for (const it of items) {
 if (it.name === 'node_modules' || it.name === '.git') continue;
 const full = path.join(dir, it.name);
 const rel = path.relative(CWD, full);
 if (it.isDirectory()) { acc.push({rel, type: 'dir'}); walk(full, depth+1, acc); }
 else {
 let size = 0; try { size = fs.statSync(full).size; } catch {}
 acc.push({rel, type: 'file', size});
 }
 }
 return acc;
 }
 return walk(CWD);
}

const BANNER_LINES = [
 '███╗  ██╗██╗  ██╗██╗██████╗ ██╗ █████╗ ',
 '████╗  ██║██║  ██║██║██╔══██╗██║██╔══██╗',
 '██╔██╗ ██║██║  ██║██║██║  ██║██║███████║',
 '██║╚██╗██║╚██╗ ██╔╝██║██║  ██║██║██╔══██║',
 '██║ ╚████║ ╚████╔╝ ██║██████╔╝██║██║  ██║',
 '╚═╝  ╚═══╝  ╚═══╝  ╚═╝╚═════╝ ╚═╝╚═╝  ╚═╝',
 '  MISSION CONTROL  ·  Nemotron + OpenCode',
];

function Banner() {
 const tick = useTicker(120);
 const colors = [RED, RED2, '#FF8A80', RED2, RED];
 return React.createElement(Box, {flexDirection: 'column', marginBottom: 1},
 React.createElement(Gradient, {name: 'morning'},
 React.createElement(BigText, {text: 'NVIDIA', font: 'simple'})
 ),
 ...BANNER_LINES.map((l, i) => React.createElement(Text, {key: i, color: colors[(i + Math.floor(tick/3)) % colors.length], bold: true}, l)),
 React.createElement(Box, {marginTop: 0},
 React.createElement(Text, {backgroundColor: RED, color: WHITE, bold: true}, '  POWERED BY NVIDIA NEMOTRON + OPENCODE  '),
 React.createElement(Text, {color: DIM}, '  interactivo · real · terminal')
 )
 );
}

function Boot({onDone}) {
 const [step, setStep] = useState(0);
 const [lines, setLines] = useState([]);
 const steps = [
 {label: 'Detectando GPU...', fn: () => safe("nvidia-smi --query-gpu=name --format=csv,noheader 2>/dev/null") || 'GPU no detectada'},
 {label: 'Verificando OpenCode...', fn: () => safe('opencode --version') || 'opencode no encontrado'},
 {label: 'Buscando modelos Nemotron...', fn: () => safe("opencode models 2>/dev/null | grep -i nemotron | head -3") || 'sin modelos'},
 {label: 'Cargando Mission Control...', fn: () => 'OK'},
 ];
 useEffect(() => {
 let mounted = true;
 (async () => {
 for (let i=0;i<steps.length;i++) {
 if(!mounted) return;
 setStep(i);
 await sleep(250);
 const res = steps[i].fn();
 if(!mounted) return;
 setLines(prev => [...prev, {label: steps[i].label, res}]);
 await sleep(200);
 }
 await sleep(400);
 if(mounted) onDone();
 })();
 return () => {mounted=false;};
 }, []);
 return React.createElement(Box, {flexDirection:'column', padding:1},
 React.createElement(Text, {color: RED, bold:true}, '◢ NVIDIA MISSION CONTROL — BOOT'),
 React.createElement(Text, {color:DIM}, 'Inicializando sistemas reales...\n'),
 ...lines.map((l,i)=>React.createElement(Box,{key:i,flexDirection:'column'},
 React.createElement(Text,null, React.createElement(Text,{color:GREEN},' '), React.createElement(Text,{color:WHITE},l.label)),
 React.createElement(Text,{color:CYAN},'  └─ '+l.res.split('\n')[0].slice(0,90))
 )),
 step < steps.length && !lines[step] ? React.createElement(Text,{color:RED2}, React.createElement(Spinner,{type:'dots'}), ' '+steps[step].label) : null
 );
}

function BoxPanel({title, children, color=RED, width}) {
 return React.createElement(Box, {flexDirection:'column', borderStyle:'round', borderColor:color, paddingX:1, marginBottom:0, width},
 title ? React.createElement(Text,{color, bold:true}, '▌ '+title) : null,
 children
 );
}

function Menu({items, selected, title}) {
 return React.createElement(BoxPanel, {title: title || 'MENÚ INTERACTIVO (↑↓ Enter · q salir)', color: RED},
 ...items.map((it, i) => {
 const sel = i === selected;
 return React.createElement(Text, {key:i, color: sel ? WHITE : DIM, backgroundColor: sel ? RED : undefined, bold: sel},
 (sel ? ' ▶ ' : '  ') + it.label + (it.hint ? `  ` : '') + (it.hint ? '' : ''),
 it.hint ? React.createElement(Text, {color: sel ? '#FFCDD2' : '#555555'}, ` — ${it.hint}`) : null
 );
 })
 );
}

function TextInputLine({label, value, cursor=true}) {
 return React.createElement(Box, {flexDirection:'column'},
 React.createElement(Text,{color:RED2, bold:true}, label),
 React.createElement(Box,{borderStyle:'round', borderColor:RED, paddingX:1},
 React.createElement(Text,{color:WHITE}, '> '+value+(cursor ? '█' : ''))
 ),
 React.createElement(Text,{color:DIM}, 'Enter=enviar · Esc=volver')
 );
}

function StatusBar({model, busy}) {
 return React.createElement(Box, {marginTop:0, gap:2},
 React.createElement(Text,{color:DIM}, 'Modelo: '),
 React.createElement(Text,{color:CYAN, bold:true}, model),
 React.createElement(Text,{color:DIM}, ' | '),
 React.createElement(Text,{color: busy?YELLOW:GREEN}, busy?'● ocupado':'● listo'),
 React.createElement(Text,{color:DIM}, ' | '),
 React.createElement(Text,{color:DIM}, 'Alumno: Fabio Rieker')
 );
}

function ResultView({title, content, color=GREEN}) {
 const lines = (content || '').split('\n').slice(0, 28);
 return React.createElement(BoxPanel,{title, color},
 ...lines.map((l,i)=>React.createElement(Text,{key:i, color:WHITE, wrap:'wrap'}, l || ' '))
 );
}

function runOpenCode(prompt, model, onData, onDone) {
 // Real execution via opencode CLI
 const args = ['run', '-m', model, prompt];
 let out = '';
 let err = '';
 const child = spawn('opencode', args, {cwd: CWD, env: process.env, stdio: ['ignore','pipe','pipe']});
 child.stdout.on('data', d => { out += d.toString(); onData(out, err); });
 child.stderr.on('data', d => { err += d.toString(); onData(out, err); });
 child.on('error', e => { err += e.message; onDone(out, err, 1); });
 child.on('close', code => onDone(out, err, code));
 return child;
}

function runOllama(prompt, model, onData, onDone) {
 // Real execution via ollama (supports nemotron-3-ultra:cloud)
 const args = ['run', model, prompt];
 let out = '';
 let err = '';
 const child = spawn('ollama', args, {cwd: CWD, env: process.env, stdio: ['ignore','pipe','pipe']});
 child.stdout.on('data', d => { out += d.toString(); onData(out, err); });
 child.stderr.on('data', d => { err += d.toString(); onData(out, err); });
 child.on('error', e => { err += e.message; onDone(out, err, 1); });
 child.on('close', code => onDone(out, err, code));
 return child;
}

function runModel(prompt, model, onData, onDone) {
 // model format: "ollama:<name>" or "opencode:<id>" or plain opencode id
 if (model.startsWith('ollama:')) return runOllama(prompt, model.slice('ollama:'.length), onData, onDone);
 if (model.startsWith('opencode:')) return runOpenCode(prompt, model.slice('opencode:'.length), onData, onDone);
 return runOpenCode(prompt, model, onData, onDone);
}

function App() {
 const {exit} = useApp();
 const [screen, _setScreen] = useState('boot'); // boot, menu, ask, running, result, info, files, report
 const setScreen = (v)=>{screenRef.current=v; _setScreen(v);};
 const [selected, setSelected] = useState(0);
 const [input, _setInput] = useState('');
 const setInput = (v)=>{ const nv = typeof v==='function'?v(inputRef.current):v; inputRef.current=nv; _setInput(nv); };
 const [result, setResult] = useState({title:'', content:''});
 const [busy, setBusy] = useState(false);
 const [model, _setModel] = useState(DEFAULT_MODEL);
 const setModel = (v)=>{ const nv = typeof v==='function'?v(modelRef.current):v; modelRef.current=nv; _setModel(nv); };
 const [sysInfo, setSysInfo] = useState(null);
 const childRef = useRef(null);
 const [liveOut, setLiveOut] = useState('');
 const inputRef = useRef('');
 const modelRef = useRef(DEFAULT_MODEL);
 const screenRef = useRef('boot');

 const menuItems = [
 {label: '[1] Chat con Nemotron (REAL)', hint: 'pregunta lo que quieras, responde en vivo', action:'ask'},
 {label: '[2] Generar codigo con IA (REAL)', hint: 'pide código/función y lo genera', action:'code'},
 {label: '[3] Estado real del sistema/GPU', hint: 'nvidia-smi, RAM, modelos, entorno', action:'info'},
 {label: '[4] Analizar proyecto real', hint: 'lee archivos reales del directorio', action:'files'},
 {label: '[5] Generar informe de mision (REAL)', hint: 'crea informe_mision.md en disco', action:'report'},
 {label: '[6] Cambiar modelo Nemotron', hint: 'alternar modelo disponible', action:'model'},
 {label: '[7] BOOM: demo visual', hint: 'animación de lanzamiento', action:'boom'},
 {label: '[8] Salir', hint: '', action:'quit'},
 ];

 useInput((ch, key) => {
 if (screen === 'menu') {
 if (key.upArrow) setSelected(s => (s - 1 + menuItems.length) % menuItems.length);
 else if (key.downArrow) setSelected(s => (s + 1) % menuItems.length);
 else if (key.return) handleAction(menuItems[selected].action);
 else if (ch === 'q') exit();
 else if (ch >= '1' && ch <= '8') { const idx = Number(ch)-1; setSelected(idx); handleAction(menuItems[idx].action); }
 } else if (screen === 'ask' || screen === 'code') {
 if (key.escape) { setScreen('menu'); setInput(''); }
 else if (key.return) { submitPrompt(); }
 else if (key.backspace || key.delete) setInput(v => v.slice(0,-1));
 else if (key.ctrl && ch === 'c') exit();
 else if (ch && !key.ctrl && !key.meta) setInput(v => v + ch);
 } else if (screen === 'result' || screen === 'info' || screen === 'files' || screen === 'report' || screen === 'boom') {
 if (key.escape || key.return || ch === 'q' || ch === ' ') setScreen('menu');
 } else if (screen === 'running') {
 if (key.escape) {
 try { childRef.current?.kill('SIGTERM'); } catch {}
 setBusy(false);
 setScreen('menu');
 }
 }
 });

 function handleAction(action) {
 if (action === 'quit') { exit(); return; }
 if (action === 'ask') { setInput(''); setScreen('ask'); return; }
 if (action === 'code') { setInput('Genera un ejemplo de '); setScreen('code'); return; }
 if (action === 'model') {
 const choices = [
 DEFAULT_MODEL,
 'opencode/big-pickle',
 'opencode/nemotron-3.5-super-vl-free',
 'ollama:nemotron-3-ultra:cloud',
 ];
 const i = choices.indexOf(modelRef.current);
 const next = choices[(i + 1) % choices.length];
 setModel(next);
 const ultraNote = next.startsWith('ollama:nemotron-3-ultra')
 ? '\n\n ULTRA CLOUD (Ollama): requiere haber iniciado sesión (link de connect) y tener créditos. Si da 402, añade saldo en https://ollama.com/plans.'
 : '\n\nEste modelo se ejecuta vía OpenCode (localmente configurado).';
 setResult({title:'MODELO CAMBIADO', content:`Modelo activo: ${next}${ultraNote}\n\nModelos Nemotron en OpenCode:\n${safe("opencode models 2>/dev/null | grep -i nemotron")}\n\nOllama local:\n${safe("ollama list 2>/dev/null | head -5")}`});
 setScreen('result');
 return;
 }
 if (action === 'info') {
 const info = getSystemInfo();
 setSysInfo(info);
 const content = [
 `Host: ${info.user}@${info.host}`,
 `GPU: ${info.gpu}`,
 `Node: ${info.node}  npm: ${info.npm}`,
 `OpenCode: ${info.opencodeVer}`,
 '',
 '--- Modelos Nemotron en OpenCode ---',
 info.models || '(ninguno listado)',
 '',
 '--- Modelos en Ollama ---',
 info.ollamaList || '(ollama no disponible)',
 '',
 '--- Memoria ---',
 info.mem,
 '',
 '--- Disco (proyecto) ---',
 info.disk,
 '',
 `Modelo Ultra (cloud): ${ULTRA_MODEL}`,
 `Modelo activo (real, verificado): ${DEFAULT_MODEL}`,
 ].join('\n');
 setResult({title:' ESTADO REAL DEL SISTEMA', content});
 setScreen('info');
 return;
 }
 if (action === 'files') {
 const files = getProjectFiles();
 const lines = files.map(f => {
 if (f.type === 'dir') return ` ${f.rel}/`;
 const kb = (f.size/1024).toFixed(1);
 return ` ${f.rel}  (${kb} KB)`;
 });
 const summary = `Proyecto: ${CWD}\nTotal items: ${files.length} (sin node_modules)\n\n` + lines.join('\n');
 setResult({title:' ARCHIVOS REALES DEL PROYECTO', content: summary});
 setScreen('files');
 return;
 }
 if (action === 'report') {
 const info = getSystemInfo();
 const files = getProjectFiles().filter(f=>f.type==='file');
 const report = `# Informe de Misión — NVIDIA Mission Control

**Generado:** ${new Date().toLocaleString('es-ES')}
**Alumno:** Fabio Rieker
**Fecha práctica:** 20 de diciembre de 2026
**Modelo (activo):** ${model}
**Herramienta:** OpenCode

## Sistema
- Host: ${info.user}@${info.host}
- GPU: ${info.gpu}
- Node: ${info.node} / npm ${info.npm}
- OpenCode: ${info.opencodeVer}

## Modelos Nemotron disponibles (OpenCode)
${info.models || '(no listado)'}

## Archivos del proyecto (${files.length})
${files.map(f=>`- ${f.rel} (${(f.size/1024).toFixed(1)} KB)`).join('\n')}

## Conclusión
Demo interactiva ejecutada. La integración Nemotron + OpenCode permite generar y operar sobre un proyecto real desde terminal.
`;
 const outPath = path.join(CWD, 'informe_mision.md');
 fs.writeFileSync(outPath, report, 'utf8');
 setResult({title:'INFORME GENERADO (archivo real)', content:`Archivo creado:\n${outPath}\n\n--- Vista previa ---\n\n${report.slice(0,1200)}`});
 setScreen('report');
 return;
 }
 if (action === 'boom') { setScreen('boom'); return; }
 }

 function submitPrompt() {
 const prompt = inputRef.current.trim();
 if (!prompt) return;
 const activeModel = modelRef.current;
 setBusy(true);
 setLiveOut('');
 setScreen('running');
 childRef.current = runModel(prompt, activeModel, (out, err) => {
 setLiveOut((out + (err ? '\n[stderr]\n'+err : '')).slice(-4000));
 }, (out, err, code) => {
 setBusy(false);
 const final = (out || '').trim() || (err || '').trim() || '(sin salida)';
 setResult({title:` Respuesta de Nemotron (${activeModel})`, content: final + `\n\n[exit code: ${code}]`});
 setScreen('result');
 });
 }

 if (screen === 'boot') return React.createElement(Boot, {onDone: () => setScreen('menu')});

 if (screen === 'boom') return React.createElement(BoomAnim, {onDone: () => setScreen('menu')});

 return React.createElement(Box, {flexDirection:'column', paddingX:1},
 React.createElement(Banner),
 React.createElement(StatusBar, {model, busy}),
 React.createElement(Text,{color:'#333333'}, '─'.repeat(80)),
 screen === 'menu' ? React.createElement(Menu, {items: menuItems, selected, title:'MENÚ INTERACTIVO — elige una acción (↑↓ + Enter, o 1-8, q salir)'}) : null,
 (screen === 'ask' || screen === 'code') ? React.createElement(Box,{flexDirection:'column'},
 React.createElement(BoxPanel,{title: screen==='code' ? ' GENERAR CÓDIGO CON NEMOTRON (real)' : ' PREGUNTAR A NEMOTRON (real)', color:CYAN},
 React.createElement(Text,{color:DIM}, screen==='code' ? 'Describe qué código quieres. Se enviará a Nemotron vía OpenCode.' : 'Escribe tu pregunta. Se enviará a Nemotron vía OpenCode y verás la respuesta real.'),
 React.createElement(Text,{color:DIM}, `Modelo: ${model}`)
 ),
 React.createElement(TextInputLine,{label:'Tu prompt:', value:input})
 ) : null,
 screen === 'running' ? React.createElement(BoxPanel,{title:'⏳ NEMOTRON TRABAJANDO (llamada real a OpenCode)...', color:YELLOW},
 React.createElement(Text,{color:YELLOW}, React.createElement(Spinner,{type:'dots'}), ' Esperando respuesta del modelo... (Esc para cancelar)'),
 React.createElement(Text,{color:DIM}, ' '),
 ...liveOut.split('\n').slice(-18).map((l,i)=>React.createElement(Text,{key:i,color:WHITE,wrap:'truncate-end'}, l))
 ) : null,
 (screen === 'result' || screen === 'info' || screen === 'files' || screen === 'report') ? React.createElement(Box,{flexDirection:'column'},
 React.createElement(ResultView,{title:result.title, content:result.content, color:GREEN}),
 React.createElement(Text,{color:DIM}, 'Enter/Esc para volver al menú')
 ) : null,
 React.createElement(Box,{marginTop:1},
 React.createElement(Text,{color:DIM}, 'NVIDIA Nemotron 3 Ultra en OpenCode · Fabio Rieker · 20/12/2026 · ',),
 React.createElement(Text,{color:RED}, 'Mission Control')
 )
 );
}

function BoomAnim({onDone}) {
 const tick = useTicker(60);
 const {stdout} = useStdout();
 const w = Math.min(stdout?.columns || 80, 90);
 const frame = tick % 12;
 useEffect(() => { const t = setTimeout(onDone, 1800); return () => clearTimeout(t); }, []);
 const h = 9;
 const cx = Math.floor(w/2); const cy = Math.floor(h/2);
 const lines = [];
 for (let y=0;y<h;y++){
 let line='';
 for (let x=0;x<w;x++){
 const dx=(x-cx)/2, dy=(y-cy);
 const dist=Math.sqrt(dx*dx+dy*dy);
 const wave=Math.abs(dist - frame*1.1);
 if (wave < 1.0) line += '@';
 else if (wave < 2.0) line += '*';
 else if (wave < 3.0) line += '.';
 else line += ' ';
 }
 lines.push(line);
 }
 const msg='  B O O M  ';
 const mid=Math.floor(h/2); const s=Math.floor(cx-msg.length/2);
 lines[mid]=lines[mid].slice(0,s)+msg+lines[mid].slice(s+msg.length);
 return React.createElement(Box,{flexDirection:'column', alignItems:'center'},
 React.createElement(Text,{color:RED2, bold:true}, '╔'+'═'.repeat(w-2)+'╗'),
 ...lines.map((l,i)=>React.createElement(Text,{key:i,color: i===mid?WHITE:RED}, '║'+l.padEnd(w-2).slice(0,w-2)+'║')),
 React.createElement(Text,{color:RED2, bold:true}, '╚'+'═'.repeat(w-2)+'╝'),
 React.createElement(Text,{backgroundColor:RED,color:WHITE,bold:true}, '  MISIÓN LANZADA — NEMOTRON 3 ULTRA + OPENCODE  ')
 );
}

render(React.createElement(App));

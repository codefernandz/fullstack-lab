// ==========================================================================================================
// Proyecto OMEGA — Simulación visual de trayectoria y cuenta regresiva
// ==========================================================================================================
// [1] Configuración global y constantes ajustables
// [2] Datos de ciudades, origen y masas de continente
// [3] Proyección equirectangular y utilidades geográficas
// [4] Estado mutable de la simulación
// [5] Redimensionado del canvas y campo de estrellas
// [6] Dibujo del mapa (océano, estrellas y puntos de tierra)
// [7] Dibujo de trayectoria, misil y marcadores
// [8] Cháchara del villano durante el vuelo
// [9] Interceptor (héroe) y lógica de interceptación
// [10] Impacto y anillos de explosión
// [11] Telemetría y UI de cuenta regresiva
// [12] Selección de objetivo, lanzamiento, aborto e inicialización
// [N] Nota técnica: La simulación es puramente visual; no representa datos reales ni debe usarse con fines operativos.
// ==========================================================================================================

'use strict';

// ==========================================================================================================
// [1] Configuración global y constantes ajustables
// ==========================================================================================================

// Referencias al canvas y su contexto 2D (se asume que existen en el DOM)
const canvas = document.getElementById('map');
const ctx = canvas.getContext('2d');

// Constantes de simulación (tiempos en ms, distancias en km)
const MISSILE_DURATION_BASE_MS = 10000; // tiempo mínimo de vuelo
const MISSILE_DURATION_PER_KM_MS = 1.2; // ms extra por km de distancia
const EARTH_RADIUS_KM = 6371; // radio terrestre para haversine
const SPEED_OF_SOUND_KMS = 340; // para el indicador Mach
const MAX_DEVICE_PIXEL_RATIO = 2; // límite de DPR para no reventar rendimiento
const STAR_COUNT = 90; // número de estrellas del fondo
const LAND_DOT_STEP = 7; // paso de la matriz de puntos de tierra
const LAND_DOT_SIZE = 2; // tamaño de cada punto de tierra
const TRAJECTORY_ARC_LIFT = 0.35; // altura del arco de la trayectoria
const TRAJECTORY_DASH = [5, 6]; // patrón de la ruta discontinua
const TRAJECTORY_SEGMENTS = 60; // densidad de muestreo de la curva
const MAX_ALTITUDE_KM = 1200; // altitud máxima mostrada en telemetría
const MARKER_RADIUS = 4; // radio de los marcadores de origen/objetivo
const MISSILE_EXHAUST_LENGTH = 26; // longitud de la estela de escape
const MISSILE_BODY_LENGTH = 6; // longitud del cuerpo del misil
const IMPACT_RING_COUNT = 5; // número de anillos de impacto
const IMPACT_RING_DELAY_MS = 120; // retardo entre anillos
const IMPACT_RING_DURATION_MS = 900; // duración de cada anillo
const IMPACT_RING_BASE_RADIUS = 6; // radio inicial del anillo
const IMPACT_RING_EXPAND = 60; // expansión máxima del anillo

// Constantes del interceptor (héroe)
const HERO_TRIGGER_MS = 5000; // aparece cuando faltan 5 s para el impacto
const HERO_SPEED_PX_S = 260; // velocidad de vuelo en px/s
const HERO_HIT_RADIUS = 10; // distancia a la que destruye el misil
const HERO_SPAWN_OFFSET = 320; // a qué distancia del objetivo entra en escena
const HERO_TRAIL_LENGTH = 18; // longitud de la estela del héroe
const HERO_RADIUS = 5; // radio visual del héroe
const HERO_COLOR = '#4aa3ff'; // color principal del héroe
const HERO_CAPE_COLOR = 'rgba(255,59,78,0.85)'; // color de la capa
const HERO_EXIT_MS = 1400; // tiempo que sigue volando tras interceptar

// Constantes de la cháchara del villano
const CHATTER_MIN_MS = 1800; // intervalo mínimo entre frases
const CHATTER_MAX_MS = 3600; // intervalo máximo entre frases

// ==========================================================================================================
// [2] Datos de ciudades, origen y masas de continente
// ==========================================================================================================

// Coordenadas de ciudades objetivo (datos de prueba en inglés)
const CITY_COORDS = {
  'NEW YORK': { lat: 40.71, lon: -74.0 },
  LONDON: { lat: 51.51, lon: -0.13 },
  TOKYO: { lat: 35.68, lon: 139.69 },
  MOSCOW: { lat: 55.75, lon: 37.62 },
  SYDNEY: { lat: -33.87, lon: 151.21 },
  'MEXICO CITY': { lat: 19.43, lon: -99.13 },
  DUBAI: { lat: 25.2, lon: 55.27 },
  'SAO PAULO': { lat: -23.55, lon: -46.63 },
};

// Base de lanzamiento del villano (isla secreta a mitad del Atlántico, claro)
const LAUNCH_ORIGIN = { lat: 15.0, lon: -40.0 };

// Frases del villano durante el vuelo (datos de prueba en inglés)
const VILLAIN_LINES = [
  'Hopefully nobody comes to destroy it.',
  'This is an evil plan that will succeed.',
  'Nothing can stop us now. Nothing.',
  'No hero knows about this base. Impossible.',
  'Nominal trajectory. Everything goes as planned.',
  'Mwahaha. I mean... stable telemetry.',
  'Remember: no witnesses, no problem.',
  'Did anyone check the radar? Whatever, surely empty.',
  'This time there will be no caped guy.',
  'The evil committee will be very proud.',
  'If something goes wrong, blame the interns.',
  'Systems at 100%. Evil at 110%.',
];

// Masas de continente aproximadas en espacio lat/lon: [latCentro, lonCentro, radioLat, radioLon]
const LAND_MASSES = [
  [58, -100, 20, 38], // América del Norte norte
  [30, -95, 18, 20], // América del Norte sur
  [12, -75, 14, 12], // América Central / Caribe
  [-10, -60, 25, 20], // América del Sur
  [-30, -62, 12, 10],
  [54, 30, 20, 55], // Europa + Rusia oeste
  [62, 90, 22, 55], // Siberia
  [12, 15, 24, 22], // África norte
  [-18, 25, 20, 18], // África sur
  [28, 78, 16, 22], // India / Asia sur
  [40, 110, 18, 28], // China / Asia este
  [-25, 133, 14, 22], // Australia
  [72, -40, 12, 22], // Groenlandia
];

// ==========================================================================================================
// [3] Proyección equirectangular y utilidades geográficas
// ==========================================================================================================

// Proyección equirectangular -> coordenadas del canvas
function project(lat, lon, w, h) {
  const x = ((lon + 180) / 360) * w;
  const y = ((90 - lat) / 180) * h;
  return { x, y };
}

// Comprueba si una coordenada cae dentro de alguna masa de continente
function isLand(lat, lon) {
  for (const [clat, clon, rlat, rlon] of LAND_MASSES) {
    // Normaliza la diferencia de longitud al rango [-180, 180]
    const dLat = (lat - clat) / rlat;
    let dLon = lon - clon;
    if (dLon > 180) dLon -= 360;
    if (dLon < -180) dLon += 360;
    dLon /= rlon;
    // Elipse: si la distancia normalizada al cuadrado <= 1, es tierra
    if (dLat * dLat + dLon * dLon <= 1) return true;
  }
  return false;
}

// Distancia haversine (km) entre dos coordenadas
function distanceKm(a, b) {
  const dLat = ((b.lat - a.lat) * Math.PI) / 180;
  const dLon = ((b.lon - a.lon) * Math.PI) / 180;
  const la1 = (a.lat * Math.PI) / 180;
  const la2 = (b.lat * Math.PI) / 180;
  // Fórmula haversine estándar
  const x = Math.sin(dLat / 2) ** 2 + Math.cos(la1) * Math.cos(la2) * Math.sin(dLon / 2) ** 2;
  return Math.round(2 * EARTH_RADIUS_KM * Math.asin(Math.sqrt(x)));
}

// Interpolación lineal de lat/lon entre dos puntos
function interpolateLatLon(a, b, t) {
  return { lat: a.lat + (b.lat - a.lat) * t, lon: a.lon + (b.lon - a.lon) * t };
}

// ==========================================================================================================
// [4] Estado mutable de la simulación
// ==========================================================================================================

// Dimensiones del canvas y DPR actual
let W = 0;
let H = 0;
let DPR = 1;

// Objetivo seleccionado actualmente (null si no hay)
let selectedTarget = null;

// Vuelo en curso (null si no hay lanzamiento activo)
let flight = null;

// Campo de estrellas del fondo
let stars = [];

// Interceptor en escena (null si no ha aparecido o ya salió)
let interceptor = null;

// Timestamp del frame anterior (para calcular dt)
let lastFrame = 0;

// Timestamp del próximo comentario del villano
let chatterNext = 0;

// Baraja de frases sin repetir
let chatterPool = [];

// Anillos de impacto activos
let impactRings = [];

// ==========================================================================================================
// [5] Redimensionado del canvas y campo de estrellas
// ==========================================================================================================

// Ajusta el canvas al tamaño real y regenera el campo de estrellas
function resize() {
  // Limita el DPR para evitar canvas gigantes en pantallas retina
  DPR = Math.min(window.devicePixelRatio || 1, MAX_DEVICE_PIXEL_RATIO);
  const r = canvas.getBoundingClientRect();
  W = r.width;
  H = r.height;
  canvas.width = W * DPR;
  canvas.height = H * DPR;
  // Escala el contexto para trabajar en unidades CSS
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);

  // Campo de estrellas sobre el océano
  stars = [];
  for (let i = 0; i < STAR_COUNT; i++) {
    stars.push({ x: Math.random() * W, y: Math.random() * H, a: Math.random() });
  }
}
window.addEventListener('resize', resize);

// ==========================================================================================================
// [6] Dibujo del mapa (océano, estrellas y puntos de tierra)
// ==========================================================================================================

// Dibuja el fondo del océano, estrellas y puntos de tierra
function drawMap() {
  // Limpia el frame anterior
  ctx.clearRect(0, 0, W, H);

  // Brillo del océano
  const g = ctx.createRadialGradient(W * 0.6, H * 0.2, 60, W * 0.6, H * 0.2, W);
  g.addColorStop(0, 'rgba(13,40,70,0.5)');
  g.addColorStop(1, 'rgba(3,7,13,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // Estrellas / ruido
  for (const s of stars) {
    // Parpadeo sutil: la alpha oscila ligeramente
    s.a += (Math.random() - 0.5) * 0.05;
    s.a = Math.max(0.1, Math.min(1, s.a));
    ctx.fillStyle = `rgba(120,180,220,${s.a * 0.25})`;
    ctx.fillRect(s.x, s.y, 1, 1);
  }

  // Puntos de tierra: recorre la matriz y pinta solo donde isLand() es true
  for (let py = 0; py < H; py += LAND_DOT_STEP) {
    for (let px = 0; px < W; px += LAND_DOT_STEP) {
      const lon = (px / W) * 360 - 180;
      const lat = 90 - (py / H) * 180;
      if (isLand(lat, lon)) {
        ctx.fillStyle = 'rgba(56,225,255,0.55)';
        ctx.fillRect(px, py, LAND_DOT_SIZE, LAND_DOT_SIZE);
      }
    }
  }
}

// ==========================================================================================================
// [7] Dibujo de trayectoria, misil y marcadores
// ==========================================================================================================

// Punto en una curva Bézier cuadrática
function bezier(p0, p1, p2, t) {
  const u = 1 - t;
  return {
    x: u * u * p0.x + 2 * u * t * p1.x + t * t * p2.x,
    y: u * u * p0.y + 2 * u * t * p1.y + t * t * p2.y,
  };
}

// Ángulo tangente de la curva Bézier en t
function bezierAngle(p0, p1, p2, t) {
  const u = 1 - t;
  const dx = 2 * u * (p1.x - p0.x) + 2 * t * (p2.x - p1.x);
  const dy = 2 * u * (p1.y - p0.y) + 2 * t * (p2.y - p1.y);
  return Math.atan2(dy, dx);
}

// Dibuja un marcador circular con brillo opcional
function marker(x, y, color, label) {
  ctx.fillStyle = color;
  ctx.shadowColor = color;
  ctx.shadowBlur = 10;
  ctx.beginPath();
  ctx.arc(x, y, MARKER_RADIUS, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;
  if (label) {
    ctx.fillStyle = color;
    ctx.font = '10px monospace';
    ctx.fillText(label, x + 8, y + 3);
  }
}

// Dibuja el misil con estela de escape
function drawMissile(x, y, ang) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(ang);

  // Estela de escape (gradiente que se desvanece hacia atrás)
  const exhaust = MISSILE_EXHAUST_LENGTH;
  const grd = ctx.createLinearGradient(-exhaust, 0, 0, 0);
  grd.addColorStop(0, 'rgba(255,181,71,0)');
  grd.addColorStop(1, 'rgba(255,181,71,0.9)');
  ctx.fillStyle = grd;
  ctx.beginPath();
  ctx.moveTo(-exhaust, -3);
  ctx.lineTo(0, 0);
  ctx.lineTo(-exhaust, 3);
  ctx.closePath();
  ctx.fill();

  // Cuerpo (triángulo blanco con brillo rojo)
  const body = MISSILE_BODY_LENGTH;
  ctx.fillStyle = '#ffffff';
  ctx.shadowColor = '#ff3b4e';
  ctx.shadowBlur = 10;
  ctx.beginPath();
  ctx.moveTo(body, 0);
  ctx.lineTo(-4, -3);
  ctx.lineTo(-4, 3);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

// Dibuja la trayectoria completa, el tramo recorrido y la cabeza del misil
function drawTrajectory(now) {
  if (!selectedTarget) return;

  // Puntos de origen y objetivo en coordenadas del canvas
  const a = project(LAUNCH_ORIGIN.lat, LAUNCH_ORIGIN.lon, W, H);
  const b = project(selectedTarget.lat, selectedTarget.lon, W, H);

  // Punto de control: elevar el arco entre ambos extremos
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2 - Math.hypot(b.x - a.x, b.y - a.y) * TRAJECTORY_ARC_LIFT;

  // Marcador de origen
  marker(a.x, a.y, '#2bff88', 'BASE');

  // Ruta completa discontinua
  ctx.setLineDash(TRAJECTORY_DASH);
  ctx.lineWidth = 1;
  ctx.strokeStyle = 'rgba(255,181,71,0.35)';
  ctx.beginPath();
  ctx.moveTo(a.x, a.y);
  ctx.quadraticCurveTo(mx, my, b.x, b.y);
  ctx.stroke();
  ctx.setLineDash([]);

  // Marcador de objetivo
  marker(b.x, b.y, '#ff3b4e', null);

  // Sin vuelo activo no hay tramo recorrido ni misil
  if (!flight) return;

  // Progreso normalizado [0, 1] del vuelo
  const p = Math.min(1, (now - flight.t0) / flight.duration);

  // Tramo recorrido (sólido y brillante)
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = 'rgba(255,59,78,0.9)';
  ctx.shadowColor = '#ff3b4e';
  ctx.shadowBlur = 12;
  ctx.beginPath();
  ctx.moveTo(a.x, a.y);
  // Muestrea la curva hasta el progreso actual
  const segs = Math.max(2, Math.floor(TRAJECTORY_SEGMENTS * p));
  for (let i = 1; i <= segs; i++) {
    const t = (i / segs) * p;
    const pt = bezier(a, { x: mx, y: my }, b, t);
    ctx.lineTo(pt.x, pt.y);
  }
  ctx.stroke();
  ctx.shadowBlur = 0;

  // Cabeza del misil: posición y ángulo tangente en el progreso actual
  const head = bezier(a, { x: mx, y: my }, b, p);
  const ang = bezierAngle(a, { x: mx, y: my }, b, p);
  drawMissile(head.x, head.y, ang);

  // Altitud según el arco (0 en extremos, máximo al centro)
  const altitude = Math.round(Math.sin(p * Math.PI) * MAX_ALTITUDE_KM);

  // Actualiza la telemetría visible con el progreso y la altitud
  updateTelemetry(p, altitude);

  // ¿Toca avisar a la caballería? (cuando queda poco para el impacto)
  const remaining = flight.duration * (1 - p);
  if (flight.active && !interceptor && remaining <= HERO_TRIGGER_MS) spawnInterceptor(b);

  // Si el misil llegó al objetivo y sigue activo, registra el impacto
  if (p >= 1 && flight.active) impact(b);

  // Guardar la posición de la cabeza para que el héroe la persiga
  flight.head = head;
}

// ==========================================================================================================
// [8] Cháchara del villano durante el vuelo
// ==========================================================================================================

// Programa el próximo comentario del villano con un intervalo aleatorio
function scheduleChatter(now) {
  chatterNext = now + CHATTER_MIN_MS + Math.random() * (CHATTER_MAX_MS - CHATTER_MIN_MS);
}

// Devuelve la siguiente frase sin repetir (baraja y repone cuando se agota)
function nextChatterLine() {
  if (chatterPool.length === 0) {
    chatterPool = VILLAIN_LINES.slice();
    // Barajar para que no salgan siempre en el mismo orden
    for (let i = chatterPool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [chatterPool[i], chatterPool[j]] = [chatterPool[j], chatterPool[i]];
    }
  }
  return chatterPool.pop();
}

// Emite comentarios del villano mientras el misil vuela y no hay interceptor
function updateChatter(now) {
  // Solo mientras el misil vuela y todavía no ha aparecido el héroe
  if (!flight || !flight.active || interceptor) return;
  if (now < chatterNext) return;
  logLine(nextChatterLine());
  scheduleChatter(now);
}

// ==========================================================================================================
// [9] Interceptor (héroe) y lógica de interceptación
// ==========================================================================================================

// Genera el interceptor entrando por un lado del objetivo
function spawnInterceptor(b) {
  // Entra en escena por encima y a un lado del objetivo
  const side = b.x > W / 2 ? 1 : -1;
  interceptor = {
    x: b.x + side * HERO_SPAWN_OFFSET,
    y: b.y - HERO_SPAWN_OFFSET * 0.7,
    trail: [],
    state: 'chase',
    exitDir: { x: side, y: -0.7 },
    tHit: 0,
  };
  setStatus('CONTACTO NO IDENTIFICADO', 'warn');
  logLine('🚀 ANOMALÍA: objeto volador aproximándose a gran velocidad', 'warn');
  logLine('🚀 ¡ES SUPERMAN!', 'warn');
}

// Actualiza la posición del interceptor y detecta la interceptación
function updateInterceptor(now, dt) {
  if (!interceptor) return;

  // Distancia a recorrer este frame (velocidad * delta time)
  const step = HERO_SPEED_PX_S * dt;

  if (interceptor.state === 'chase') {
    // Persigue la cabeza del misil
    const t = flight && flight.head;
    if (!t) {
      interceptor = null;
      return;
    }
    const dx = t.x - interceptor.x;
    const dy = t.y - interceptor.y;
    const d = Math.hypot(dx, dy);
    // Si está dentro del radio de impacto o llegaría este frame, intercepta
    if (d <= HERO_HIT_RADIUS || d <= step) {
      interceptor.x = t.x;
      interceptor.y = t.y;
      handleIntercept(t);
    } else {
      // Avanza hacia el objetivo
      interceptor.x += (dx / d) * step;
      interceptor.y += (dy / d) * step;
    }
  } else {
    // Sale de escena tras el impacto
    interceptor.x += interceptor.exitDir.x * step;
    interceptor.y += interceptor.exitDir.y * step;
    if (now - interceptor.tHit > HERO_EXIT_MS) {
      interceptor = null;
      return;
    }
  }

  // Registra la estela y recorta si excede la longitud máxima
  interceptor.trail.push({ x: interceptor.x, y: interceptor.y });
  if (interceptor.trail.length > HERO_TRAIL_LENGTH) interceptor.trail.shift();
}

// Destruye el misil y actualiza la UI
function handleIntercept(at) {
  if (!interceptor || !flight) return;

  interceptor.state = 'exit';
  interceptor.tHit = performance.now();
  // Rebota hacia arriba en dirección contraria a la de entrada
  interceptor.exitDir = { x: -interceptor.exitDir.x, y: -1 };

  // Cancela el vuelo
  flight = null;
  setStatus('MISIL DESTRUIDO', 'abort');
  el('clock').textContent = '00:00:00';
  el('cdFill').style.width = '0%';
  el('progress').textContent = '—';
  el('speed').textContent = '— Mach';
  el('altitude').textContent = '— km';
  logLine('⚠️ OJIVA INTERCEPTADA EN VUELO', 'warn');
  logLine('✅ MISIL DESTRUIDO. CERO VÍCTIMAS.', 'ok');

  // Anillos de impacto azules (interceptación, no explosión)
  for (let i = 0; i < IMPACT_RING_COUNT; i++) {
    impactRings.push({
      t0: performance.now() + i * IMPACT_RING_DELAY_MS,
      x: at.x,
      y: at.y,
      color: '74,163,255',
    });
  }

  // Reactiva el botón de lanzar y desactiva abortar
  el('launchBtn').disabled = false;
  el('launchBtn').textContent = '▶ REINICIAR';
  el('abortBtn').disabled = true;
}

// Dibuja el interceptor con su estela y capa
function drawInterceptor() {
  if (!interceptor) return;

  // Estela azul: puntos que se hacen más pequeños y transparentes hacia atrás
  for (let i = 0; i < interceptor.trail.length; i++) {
    const a = (i + 1) / interceptor.trail.length;
    const pt = interceptor.trail[i];
    ctx.fillStyle = `rgba(74,163,255,${a * 0.5})`;
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, HERO_RADIUS * a * 0.8, 0, Math.PI * 2);
    ctx.fill();
  }

  // Capa: un trazo rojo detrás del punto
  if (interceptor.trail.length > 1) {
    const prev = interceptor.trail[Math.max(0, interceptor.trail.length - 5)];
    ctx.strokeStyle = HERO_CAPE_COLOR;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(prev.x, prev.y);
    ctx.lineTo(interceptor.x, interceptor.y);
    ctx.stroke();
  }

  // El héroe (círculo azul con brillo)
  ctx.fillStyle = HERO_COLOR;
  ctx.shadowColor = HERO_COLOR;
  ctx.shadowBlur = 16;
  ctx.beginPath();
  ctx.arc(interceptor.x, interceptor.y, HERO_RADIUS, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;

  // Marca "S" junto al héroe
  ctx.fillStyle = HERO_COLOR;
  ctx.font = 'bold 11px monospace';
  ctx.fillText('S', interceptor.x + 9, interceptor.y + 4);
}

// ==========================================================================================================
// [10] Impacto y anillos de explosión
// ==========================================================================================================

// Registra el impacto del misil en el objetivo
function impact(b) {
  if (!flight || !selectedTarget) return;

  flight.active = false;
  setStatus('IMPACTO CONFIRMADO', 'done');
  logLine(`💥 IMPACTO EN ${selectedTarget.name.toUpperCase()}`, 'err');
  logLine('💥 OBJETIVO NEUTRALIZADO', 'err');

  // Anillos rojos de explosión
  for (let i = 0; i < IMPACT_RING_COUNT; i++) {
    impactRings.push({ t0: performance.now() + i * IMPACT_RING_DELAY_MS, x: b.x, y: b.y });
  }

  el('launchBtn').disabled = false;
  el('launchBtn').textContent = '▶ REINICIAR';
  el('abortBtn').disabled = true;
}

// Dibuja y expira los anillos de impacto
function drawImpact(now) {
  // Elimina los anillos caducados
  impactRings = impactRings.filter((r) => now - r.t0 < IMPACT_RING_DURATION_MS);
  for (const r of impactRings) {
    // Aún no ha llegado su turno (retardo escalonado)
    if (now < r.t0) continue;
    const p = (now - r.t0) / IMPACT_RING_DURATION_MS;
    // El anillo crece y se desvanece
    ctx.strokeStyle = `rgba(${r.color || '255,59,78'},${1 - p})`;
    ctx.lineWidth = 3 * (1 - p);
    ctx.beginPath();
    ctx.arc(r.x, r.y, IMPACT_RING_BASE_RADIUS + p * IMPACT_RING_EXPAND, 0, Math.PI * 2);
    ctx.stroke();
  }
}

// ==========================================================================================================
// [11] Telemetría y UI de cuenta regresiva
// ==========================================================================================================

// Atajo para obtener elementos del DOM por id
const el = (id) => document.getElementById(id);

// Actualiza la telemetría visible durante el vuelo
function updateTelemetry(p, altitude) {
  if (!flight || !selectedTarget) return;

  // Tiempo restante y barra de progreso
  const remain = flight.duration * (1 - p);
  el('clock').textContent = fmtTime(remain);
  el('cdFill').style.width = (p * 100).toFixed(1) + '%';
  el('progress').textContent = Math.round(p * 100) + '%';
  el('altitude').textContent = altitude + ' km';

  // Velocidad en Mach: distancia / duración en segundos / velocidad del sonido
  const speed = (flight.dist / (flight.duration / 1000) / SPEED_OF_SOUND_KMS).toFixed(1);
  el('speed').textContent = 'Mach ' + speed;

  // Lat/lon en vivo de la cabeza del misil
  const cur = interpolateLatLon(LAUNCH_ORIGIN, selectedTarget, p);
  el('lat').textContent = cur.lat.toFixed(2);
  el('lon').textContent = cur.lon.toFixed(2);
}

// Formatea milisegundos como HH:MM:SS
function fmtTime(ms) {
  const s = Math.max(0, Math.ceil(ms / 1000));
  const hh = String(Math.floor(s / 3600)).padStart(2, '0');
  const mm = String(Math.floor((s % 3600) / 60)).padStart(2, '0');
  const ss = String(s % 60).padStart(2, '0');
  return `${hh}:${mm}:${ss}`;
}

// Actualiza el texto y la clase del indicador de estado
function setStatus(text, cls) {
  el('statusText').textContent = text;
  const s = document.querySelector('.status');
  if (s) s.className = 'status ' + (cls || '');
}

// Añade una línea al registro de eventos
function logLine(msg, cls) {
  const box = el('log');
  if (!box) return;
  const line = document.createElement('div');
  if (cls) line.className = cls;
  // Marca de tiempo en formato local español 24h
  const time = new Date().toLocaleTimeString('es', { hour12: false });
  line.textContent = `[${time}] ${msg}`;
  box.appendChild(line);
  box.scrollTop = box.scrollHeight;
}

// ==========================================================================================================
// [12] Selección de objetivo, lanzamiento, aborto e inicialización
// ==========================================================================================================

// Fija el objetivo seleccionado y actualiza la UI
function selectTarget(name) {
  const coord = CITY_COORDS[name];
  if (!coord) {
    logLine('⚠️ ERROR: ciudad desconocida', 'err');
    return;
  }

  selectedTarget = { name, ...coord };
  el('destName').textContent = name;
  el('targetLabel').textContent = name;

  // Distancia desde la base y mostrarla formateada
  const d = distanceKm(LAUNCH_ORIGIN, selectedTarget);
  el('distance').textContent = d.toLocaleString('es') + ' km';

  // Colocar la mira sobre la ciudad
  const b = project(selectedTarget.lat, selectedTarget.lon, W, H);
  const ch = el('crosshair');
  if (ch) {
    ch.style.left = b.x + 'px';
    ch.style.top = b.y + 'px';
    ch.classList.add('show');
  }

  // Marcar visualmente el botón activo
  document.querySelectorAll('.tg-buttons button').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.name === name);
  });

  logLine(`📌 Objetivo fijado: ${name} (${d.toLocaleString('es')} km)`, 'warn');
}

// Inicia el lanzamiento hacia el objetivo seleccionado
function startLaunch() {
  if (!selectedTarget) {
    logLine('⚠️ ERROR: sin objetivo seleccionado', 'err');
    return;
  }

  // Reinicia anillos y limpia interceptor previo
  impactRings = [];
  interceptor = null;

  // Calcula duración en función de la distancia
  const dist = distanceKm(LAUNCH_ORIGIN, selectedTarget);
  const duration = MISSILE_DURATION_BASE_MS + dist * MISSILE_DURATION_PER_KM_MS;

  // Crea el vuelo activo
  flight = { t0: performance.now(), duration, dist, active: true };
  setStatus('MISIL EN VUELO', 'live');
  el('launchBtn').disabled = true;
  el('abortBtn').disabled = false;
  logLine(`🚀 LANZAMIENTO INICIADO -> ${selectedTarget.name}`, 'err');
  logLine(`⏱️ Tiempo de vuelo estimado: ${fmtTime(duration)}`);

  // Programa la primera frase del villano
  scheduleChatter(performance.now());
}

// Aborta el lanzamiento en curso
function abort() {
  if (!flight) return;
  flight = null;
  interceptor = null;
  setStatus('LANZAMIENTO ABORTADO', 'abort');
  el('clock').textContent = '00:00:00';
  el('cdFill').style.width = '0%';
  el('progress').textContent = '0%';
  el('launchBtn').disabled = false;
  el('abortBtn').disabled = true;
  logLine('⚠️ SECUENCIA ABORTADA POR OPERADOR', 'warn');
}

// Bucle principal de animación
function frame(now) {
  // Delta time en segundos, limitado a 50 ms para evitar saltos grandes
  const dt = lastFrame ? Math.min((now - lastFrame) / 1000, 0.05) : 0;
  lastFrame = now;

  // Orden de dibujo: mapa -> trayectoria -> cháchara -> interceptor -> impacto
  drawMap();
  drawTrajectory(now);
  updateChatter(now);
  updateInterceptor(now, dt);
  drawInterceptor();
  drawImpact(now);

  // Reloj en vivo de la esquina
  el('clockNow').textContent = new Date().toLocaleTimeString('es', { hour12: false });

  // Siguiente frame
  requestAnimationFrame(frame);
}

// Inicializa la simulación: canvas, botones, objetivo por defecto y bucle
function init() {
  resize();
  el('origin').textContent = 'BASE VULCANO';

  // Crea dinámicamente los botones de selección de objetivo
  const box = el('targetButtons');
  if (!box) return;
  Object.keys(CITY_COORDS).forEach((name) => {
    const btn = document.createElement('button');
    btn.textContent = name;
    btn.dataset.name = name;
    btn.onclick = () => selectTarget(name);
    box.appendChild(btn);
  });

  // Engancha los botones de lanzar y abortar
  el('launchBtn').onclick = startLaunch;
  el('abortBtn').onclick = abort;

  // Mensajes iniciales en el registro
  logLine('🛰️ Sistema OMEGA en línea.');
  logLine('📌 Esperando selección de objetivo...', 'warn');

  // Selecciona un objetivo por defecto y arranca el bucle
  selectTarget('NEW YORK');
  requestAnimationFrame(frame);
}

init();

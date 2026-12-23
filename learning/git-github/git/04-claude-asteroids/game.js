'use strict';

// ==========================================================================================================
// Asteroids — juego arcade en Canvas 2D
// ==========================================================================================================
// [1] Referencias al canvas, dimensiones y controles
// [2] Utilidades y entidades del juego
// [3] Estado de la partida, niveles y lógica de colisiones
// [4] Renderizado y telemetría del HUD
// [5] Bucle principal e inicialización
// [N] Nota técnica: Juego arcade recreativo; no representa ni controla sistemas reales.
// ==========================================================================================================

// ==========================================================================================================
// [1] Referencias al canvas, dimensiones y controles
// ==========================================================================================================

// Referencias al documento, al canvas y al contexto 2D
const el = (id) => document.getElementById(id);
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
// Todas las entidades usan estas dimensiones como límites del campo de juego
const W = 800;
const H = 600;

// Controles mantenidos y pulsaciones iniciales
const keys = {};
const justPressed = {};

// Conserva las teclas mantenidas y registra aparte la pulsación inicial para acciones de un solo disparo
window.addEventListener('keydown', (e) => {
  justPressed[e.code] = !keys[e.code];
  keys[e.code] = true;
  if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault();
});
window.addEventListener('keyup', (e) => {
  keys[e.code] = false;
});

// Consume la pulsación inicial para que no se repita mientras la tecla siga mantenida
function pressed(code) {
  const val = justPressed[code];
  justPressed[code] = false;
  return val;
}

// ==========================================================================================================
// [2] Utilidades y entidades del juego
// ==========================================================================================================

// Envuelve una coordenada dentro del campo, también cuando el valor es negativo
const wrap = (v, max) => ((v % max) + max) % max;
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const rand = (min, max) => min + Math.random() * (max - min);
const randInt = (min, max) => Math.floor(rand(min, max + 1));

// Proyectil que avanza en la dirección de disparo y desaparece al agotar su tiempo de vida
class Bullet {
  constructor(x, y, angle) {
    this.x = x;
    this.y = y;
    const SPEED = 520;
    this.vx = Math.cos(angle) * SPEED;
    this.vy = Math.sin(angle) * SPEED;
    this.ttl = 1.1;
    this.radius = 2;
    this.dead = false;
  }

  // Avanza el proyectil, lo envuelve en los bordes y lo marca como muerto al agotarse
  update(dt) {
    this.x = wrap(this.x + this.vx * dt, W);
    this.y = wrap(this.y + this.vy * dt, H);
    this.ttl -= dt;
    if (this.ttl <= 0) this.dead = true;
  }

  // Dibuja el proyectil como un pequeño punto blanco
  draw() {
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fill();
  }
}

// Los índices corresponden al tamaño del asteroide: 1 pequeño, 2 mediano y 3 grande
const RADII = [0, 16, 30, 50]; // por tamaño 1, 2, 3
const SPEEDS = [0, 85, 55, 32]; // velocidad base por tamaño
const POINTS = [0, 100, 50, 20]; // puntos por tamaño

// Asteroide con velocidad, rotación y silueta irregular generadas al crearse
class Asteroid {
  constructor(x, y, size = 3) {
    this.x = x;
    this.y = y;
    this.size = size;
    this.radius = RADII[size];
    this.dead = false;

    const angle = rand(0, Math.PI * 2);
    const speed = SPEEDS[size] + rand(-15, 15);
    this.vx = Math.cos(angle) * speed;
    this.vy = Math.sin(angle) * speed;
    this.rotSpeed = rand(-1.2, 1.2);
    this.rot = rand(0, Math.PI * 2);

    // Polígono irregular
    const n = randInt(8, 13);
    this.verts = [];
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      const r = this.radius * rand(0.6, 1.0);
      this.verts.push([Math.cos(a) * r, Math.sin(a) * r]);
    }
  }

  // Mueve el asteroide con envoltura en los bordes y actualiza su rotación
  update(dt) {
    this.x = wrap(this.x + this.vx * dt, W);
    this.y = wrap(this.y + this.vy * dt, H);
    this.rot += this.rotSpeed * dt;
  }

  split() {
    // Los pequeños no generan fragmentos; los demás se dividen en dos del tamaño siguiente
    if (this.size <= 1) return [];
    return [new Asteroid(this.x, this.y, this.size - 1), new Asteroid(this.x, this.y, this.size - 1)];
  }

  // Dibuja la silueta irregular del asteroide con su rotación actual
  draw() {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.rot);
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 1.5;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(this.verts[0][0], this.verts[0][1]);
    for (let i = 1; i < this.verts.length; i++) ctx.lineTo(this.verts[i][0], this.verts[i][1]);
    ctx.closePath();
    ctx.stroke();
    ctx.restore();
  }
}

class Ship {
  constructor() {
    this.reset();
  }

  reset() {
    // Reaparece en el centro y recibe unos segundos de invencibilidad
    this.x = W / 2;
    this.y = H / 2;
    this.angle = -Math.PI / 2;
    this.vx = 0;
    this.vy = 0;
    this.radius = 12;
    this.thrusting = false;
    this.invincible = 3;
    this.shootCooldown = 0;
    this.dead = false;
  }

  // Aplica rotación, propulsión, arrastre e inercia; mantiene la nave dentro del campo
  update(dt) {
    if (this.dead) return;
    if (this.invincible > 0) this.invincible -= dt;
    if (this.shootCooldown > 0) this.shootCooldown -= dt;

    const ROT = 3.5; // rad/s
    const THRUST = 260; // px/s²
    const DRAG = 0.987;

    if (keys['ArrowLeft']) this.angle -= ROT * dt;
    if (keys['ArrowRight']) this.angle += ROT * dt;

    this.thrusting = !!keys['ArrowUp'];
    if (this.thrusting) {
      this.vx += Math.cos(this.angle) * THRUST * dt;
      this.vy += Math.sin(this.angle) * THRUST * dt;
    }

    this.vx *= DRAG;
    this.vy *= DRAG;
    this.x = wrap(this.x + this.vx * dt, W);
    this.y = wrap(this.y + this.vy * dt, H);
  }

  // Devuelve un proyectil nuevo si el enfriamiento lo permite
  tryShoot() {
    // Limita la cadencia y origina el proyectil delante de la nave
    if (this.shootCooldown > 0 || this.dead) return [];
    this.shootCooldown = 0.2;
    const NOSE = 21;
    const ox = this.x + Math.cos(this.angle) * NOSE;
    const oy = this.y + Math.sin(this.angle) * NOSE;
    return [new Bullet(ox, oy, this.angle)];
  }

  // Dibuja la nave, su llama de propulsión y el parpadeo de invencibilidad
  draw() {
    if (this.dead) return;
    // Parpadeo durante invencibilidad de reaparición
    if (this.invincible > 0 && Math.floor(this.invincible * 8) % 2 === 0) return;

    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.angle);
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 1.5;
    ctx.lineJoin = 'round';

    // Silueta clásica: triángulo con muesca trasera
    ctx.beginPath();
    ctx.moveTo(20, 0); // nariz
    ctx.lineTo(-12, -9); // ala izquierda
    ctx.lineTo(-7, 0); // muesca trasera
    ctx.lineTo(-12, 9); // ala derecha
    ctx.closePath();
    ctx.stroke();

    // Llama del propulsor
    if (this.thrusting && Math.random() > 0.35) {
      ctx.beginPath();
      ctx.moveTo(-8, -4);
      ctx.lineTo(-8 - rand(6, 14), 0);
      ctx.lineTo(-8, 4);
      ctx.strokeStyle = 'rgba(255, 130, 0, 0.85)';
      ctx.stroke();
    }

    ctx.restore();
  }
}

// Partícula breve que deja una pequeña estela mientras se desvanece
class Particle {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    const angle = rand(0, Math.PI * 2);
    const speed = rand(30, 130);
    this.vx = Math.cos(angle) * speed;
    this.vy = Math.sin(angle) * speed;
    this.life = rand(0.4, 1.1);
    this.ttl = this.life;
    this.dead = false;
  }

  // Desplaza la partícula y reduce su tiempo de vida restante
  update(dt) {
    this.x += this.vx * dt;
    this.y += this.vy * dt;
    this.ttl -= dt;
    if (this.ttl <= 0) this.dead = true;
  }

  // Dibuja la estela de la partícula con opacidad proporcional a su vida
  draw() {
    const alpha = this.ttl / this.life;
    ctx.strokeStyle = `rgba(255,255,255,${alpha.toFixed(2)})`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(this.x, this.y);
    ctx.lineTo(this.x - this.vx * 0.05, this.y - this.vy * 0.05);
    ctx.stroke();
  }
}

// ==========================================================================================================
// [3] Estado de la partida, niveles y lógica de colisiones
// ==========================================================================================================

// Entidades y valores mutables de la partida actual
let ship, bullets, asteroids, particles;
let score, lives, level;
let state; // 'playing' | 'dead' | 'gameover'
let deadTimer;

// Coloca asteroides fuera del área inmediata de aparición de la nave
function spawnAsteroids(count) {
  const SAFE_DIST = 130;
  for (let i = 0; i < count; i++) {
    let x, y;
    do {
      x = rand(0, W);
      y = rand(0, H);
    } while (Math.hypot(x - W / 2, y - H / 2) < SAFE_DIST);
    asteroids.push(new Asteroid(x, y, 3));
  }
}

function initGame() {
  // Restablece por completo la partida y crea el primer grupo de asteroides
  ship = new Ship();
  bullets = [];
  asteroids = [];
  particles = [];
  score = 0;
  lives = 3;
  level = 1;
  state = 'playing';
  spawnAsteroids(4);
  logLine('Nave desplegada. Buena suerte, piloto.', 'ok');
}

function nextLevel() {
  // Conserva puntuación y vidas; reinicia entidades temporales y aumenta la cantidad de asteroides
  level++;
  bullets = [];
  particles = [];
  ship.reset();
  spawnAsteroids(3 + level);
  logLine(`Sector despejado. Iniciando nivel ${level}.`, 'ok');
}

// Genera una explosión de partículas en las coordenadas indicadas
function explode(x, y, count = 8) {
  for (let i = 0; i < count; i++) particles.push(new Particle(x, y));
}

function killShip() {
  // Decide si la partida continúa con una reaparición o termina por falta de vidas
  explode(ship.x, ship.y, 14);
  ship.dead = true;
  lives--;
  if (lives <= 0) {
    state = 'gameover';
    logLine('Todas las vidas perdidas. Misión finalizada.', 'danger');
  } else {
    state = 'dead';
    deadTimer = 2;
    logLine(`Nave destruida. Vidas restantes: ${lives}.`, 'warn');
  }
}

// ── Update ────────────────────────────────────────────────────────────────────
function update(dt) {
  // En game over solo se actualizan partículas; Espacio inicia una partida nueva
  if (state === 'gameover') {
    if (pressed('Space')) initGame();
    particles.forEach((p) => p.update(dt));
    particles = particles.filter((p) => !p.dead);
    return;
  }

  // Durante la reaparición la nave no se controla, pero el resto de entidades sigue avanzando
  if (state === 'dead') {
    deadTimer -= dt;
    particles.forEach((p) => p.update(dt));
    particles = particles.filter((p) => !p.dead);
    asteroids.forEach((a) => a.update(dt));
    if (deadTimer <= 0) {
      state = 'playing';
      ship.reset();
    }
    return;
  }

  // Disparar
  if (pressed('Space')) {
    bullets.push(...ship.tryShoot());
  }

  ship.update(dt);
  bullets.forEach((b) => b.update(dt));
  asteroids.forEach((a) => a.update(dt));
  particles.forEach((p) => p.update(dt));

  bullets = bullets.filter((b) => !b.dead);
  particles = particles.filter((p) => !p.dead);

  // Bala vs asteroide
  // Las colisiones marcan entidades como muertas y acumulan los fragmentos para añadirlos al final
  const newAsteroids = [];
  for (const b of bullets) {
    for (const a of asteroids) {
      if (!a.dead && !b.dead && dist(b, a) < a.radius) {
        b.dead = true;
        a.dead = true;
        score += POINTS[a.size];
        explode(a.x, a.y, a.size * 5);
        newAsteroids.push(...a.split());
      }
    }
  }
  asteroids = asteroids.filter((a) => !a.dead).concat(newAsteroids);
  bullets = bullets.filter((b) => !b.dead);

  // Nave vs asteroide
  if (ship.invincible <= 0) {
    for (const a of asteroids) {
      if (dist(ship, a) < ship.radius + a.radius * 0.82) {
        killShip();
        break;
      }
    }
  }

  // Nivel completado
  if (asteroids.length === 0) nextLevel();
}

// ==========================================================================================================
// [4] Renderizado y telemetría del HUD
// ==========================================================================================================

// Pantalla de texto centrada usada para comunicar el fin de la partida
// Dibuja el mensaje superpuesto de fin de partida
function drawOverlay(title, sub) {
  ctx.textAlign = 'center';
  ctx.fillStyle = '#fff';
  ctx.font = 'bold 46px monospace';
  ctx.fillText(title, W / 2, H / 2 - 18);
  ctx.font = '18px monospace';
  ctx.fillStyle = 'rgba(255,255,255,0.65)';
  ctx.fillText(sub, W / 2, H / 2 + 22);
}

function draw() {
  // Limpia el frame y dibuja las entidades en orden de profundidad
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, W, H);

  particles.forEach((p) => p.draw());
  asteroids.forEach((a) => a.draw());
  bullets.forEach((b) => b.draw());
  ship.draw();

  if (state === 'gameover') drawOverlay('GAME OVER', `PUNTAJE: ${score}   —   ESPACIO PARA REINICIAR`);

  syncHud();
}

// Sincroniza las lecturas HTML con el estado actual de la partida
function syncHud() {
  el('score').textContent = String(score).padStart(6, '0');
  el('level').textContent = String(level).padStart(2, '0');
  el('remaining').textContent = String(asteroids.length).padStart(2, '0');
  el('lives').textContent = String(lives);

  const status = el('status');
  if (state === 'gameover') {
    status.className = 'status danger';
    el('statusText').textContent = 'SEÑAL PERDIDA';
  } else if (state === 'dead') {
    status.className = 'status warn';
    el('statusText').textContent = 'RECONSTRUYENDO NAVE';
  } else {
    status.className = 'status live';
    el('statusText').textContent = 'NAVE EN VUELO';
  }
}

// Añade una entrada con hora local al registro visible
function logLine(message, type = '') {
  const box = el('log');
  const line = document.createElement('div');
  const time = new Date().toLocaleTimeString('es', { hour12: false });

  if (type) line.className = type;
  line.textContent = `[${time}] ${message}`;
  box.appendChild(line);

  if (box.children.length > 8) box.firstElementChild.remove();
  box.scrollTop = box.scrollHeight;
}

// ==========================================================================================================
// [5] Bucle principal e inicialización
// ==========================================================================================================

let lastTime = null;

function loop(ts) {
  // Limita delta time para evitar saltos grandes si el navegador pausa o ralentiza el frame
  const dt = lastTime === null ? 0 : Math.min((ts - lastTime) / 1000, 0.05);
  lastTime = ts;
  update(dt);
  draw();
  el('clockNow').textContent = new Date().toLocaleTimeString('es', { hour12: false });
  requestAnimationFrame(loop);
}

// Conecta el control de reinicio e inicia la partida y el bucle de animación
el('restartBtn').addEventListener('click', initGame);
initGame();
requestAnimationFrame(loop);

// ==========================================================================================================
// Sitio Repositorio — Filtros de misiones, alarma y progreso de conquista
// ==========================================================================================================
// [1] Referencias del DOM y datos de progreso
// [2] Filtrado de misiones por estado
// [3] Apertura y cierre de la alarma
// [4] Actualización periódica del progreso de conquista
// [5] Eventos, atajos de teclado e inicialización
// [N] Nota técnica: Las interacciones dependen de elementos existentes en el DOM y no realizan operaciones reales.
// ==========================================================================================================

// ==========================================================================================================
// [1] Referencias del DOM y datos de progreso
// ==========================================================================================================

// Botones de filtro y tarjetas de misión que se muestran u ocultan
const filterButtons = document.querySelectorAll('.filter');
const missions = document.querySelectorAll('.mission');
// Elementos de la alarma: botón de apertura, capa superpuesta y botón de cierre
const alarmButton = document.querySelector('#alarmButton');
const closeAlarmButton = document.querySelector('#closeAlarmButton');
const alarmOverlay = document.querySelector('#alarmOverlay');
// Elementos del progreso de conquista en la tarjeta de amenaza
const progressBar = document.querySelector('#progressBar');
const progressValue = document.querySelector('#progressValue');
const statusMessage = document.querySelector('#statusMessage');

// Actualizaciones cíclicas de prueba que alimentan la tarjeta de progreso
const conquestUpdates = [
  {
    progress: 41,
    message: 'Fase actual: Brainiac intenta recordar la contraseña del Wi-Fi lunar.',
  },
  {
    progress: 46,
    message: 'Fase actual: Magneto está separando los clips del resto del inventario.',
  },
  {
    progress: 52,
    message: 'Fase actual: Mystique se infiltró en una reunión que pudo ser un correo.',
  },
  {
    progress: 37,
    message: 'Fase actual: conseguir presupuesto sin emitir factura.',
  },
];

// Índice de la actualización que se mostrará en el siguiente ciclo
let currentUpdateIndex = 0;

// ==========================================================================================================
// [2] Filtrado de misiones por estado
// ==========================================================================================================

// Muestra las misiones cuyo estado coincide con el filtro; 'all' muestra todas
function filterMissions(selectedStatus) {
  missions.forEach((mission) => {
    const shouldShow = selectedStatus === 'all' || mission.dataset.status === selectedStatus;

    mission.classList.toggle('is-hidden', !shouldShow);
  });
}

// Marca el botón pulsado como activo y aplica su valor de data-filter
function selectFilter(selectedButton) {
  filterButtons.forEach((button) => {
    const isSelected = button === selectedButton;
    button.classList.toggle('is-active', isSelected);
    button.setAttribute('aria-pressed', String(isSelected));
  });

  filterMissions(selectedButton.dataset.filter);
}

// ==========================================================================================================
// [3] Apertura y cierre de la alarma
// ==========================================================================================================

// Muestra la superposición roja y mueve el foco al botón de cierre
function openAlarm() {
  alarmOverlay.classList.add('is-visible');
  alarmOverlay.setAttribute('aria-hidden', 'false');
  closeAlarmButton.focus();
}

// Oculta la superposición y devuelve el foco al botón que abrió la alarma
function closeAlarm() {
  alarmOverlay.classList.remove('is-visible');
  alarmOverlay.setAttribute('aria-hidden', 'true');
  alarmButton.focus();
}

// ==========================================================================================================
// [4] Actualización periódica del progreso de conquista
// ==========================================================================================================

// Avanza a la siguiente actualización y actualiza barra, porcentaje y mensaje
function updateConquestProgress() {
  currentUpdateIndex = (currentUpdateIndex + 1) % conquestUpdates.length;
  const update = conquestUpdates[currentUpdateIndex];

  progressBar.style.width = `${update.progress}%`;
  progressValue.textContent = `${update.progress}%`;
  statusMessage.textContent = update.message;
}

// ==========================================================================================================
// [5] Eventos, atajos de teclado e inicialización
// ==========================================================================================================

// Cada botón de filtro aplica su propio estado al pulsarse
filterButtons.forEach((button) => {
  button.addEventListener('click', () => selectFilter(button));
});

// Abrir y cerrar la alarma desde sus botones
alarmButton.addEventListener('click', openAlarm);
closeAlarmButton.addEventListener('click', closeAlarm);

// Clic en el fondo de la alarma: cierra solo si no se pulsó el contenido central
alarmOverlay.addEventListener('click', (event) => {
  if (event.target === alarmOverlay) {
    closeAlarm();
  }
});

// La tecla Escape también cierra la alarma cuando está visible
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && alarmOverlay.classList.contains('is-visible')) {
    closeAlarm();
  }
});

// Actualiza el progreso de conquista cada 5 segundos
setInterval(updateConquestProgress, 5000);

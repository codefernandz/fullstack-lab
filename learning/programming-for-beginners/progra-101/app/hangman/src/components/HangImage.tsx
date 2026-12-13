// ==========================================================================================================
// Componente Visual del Ahorcado (HangImage): Renderizado Vectorial SVG por Etapas
// ==========================================================================================================
// [1] Define la interfaz 'Props' para recibir el contador de intentos fallidos (0 a 9)
// [2] Normaliza el número de etapa dentro de un rango seguro (0 a 9) sin mutar las props
// [3] Renderiza progresivamente cada pieza de la horca y el personaje en SVG acorde a la paleta CSS
// [4] Nota técnica: Usar SVG inline elimina 10 peticiones de imagen y garantiza nitidez perfecta en Retina/4K
// ==========================================================================================================

// ==========================================================================================================
// [1] Definición de Props del Componente
// ==========================================================================================================

interface Props {
  imageNumber: number;
}

// ==========================================================================================================
// [2] Componente Funcional HangImage (SVG Vectorial)
// ==========================================================================================================

export function HangImage({ imageNumber }: Props) {
  // Asegura que la etapa esté siempre entre 0 y 9
  const stage: number = Math.max(0, Math.min(imageNumber, 9));

  // Color dinámico: azul TypeScript (#3178c6) durante la partida y rojo (#ef4444) en la etapa final (9)
  const characterColor: string = stage >= 9 ? '#ef4444' : '#3178c6';
  const gallowsColor: string = '#0f172a';

  return (
    <svg
      width="220"
      height="250"
      viewBox="0 0 220 250"
      role="img"
      aria-label={`Estado del ahorcado: intento ${stage} de 9`}
      style={{ display: 'block', margin: '0 auto 16px' }}
    >
      {/* Fondo sutil redondeado acorde a la tarjeta */}
      <rect x="4" y="4" width="212" height="242" rx="14" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="2" />

      {/* [Etapa 0] Base inferior de la horca */}
      <line x1="35" y1="220" x2="135" y2="220" stroke={gallowsColor} strokeWidth="7" strokeLinecap="round" />

      {/* [Etapa 1] Poste vertical */}
      {stage >= 1 && (
        <line x1="75" y1="220" x2="75" y2="30" stroke={gallowsColor} strokeWidth="7" strokeLinecap="round" />
      )}

      {/* [Etapa 2] Travesaño superior y refuerzo diagonal */}
      {stage >= 2 && (
        <>
          <line x1="75" y1="30" x2="155" y2="30" stroke={gallowsColor} strokeWidth="7" strokeLinecap="round" />
          <line x1="75" y1="62" x2="107" y2="30" stroke={gallowsColor} strokeWidth="5" strokeLinecap="round" />
        </>
      )}

      {/* [Etapa 3] Cuerda vertical */}
      {stage >= 3 && <line x1="155" y1="30" x2="155" y2="62" stroke="#94a3b8" strokeWidth="4" strokeLinecap="round" />}

      {/* [Etapa 4] Cabeza del personaje */}
      {stage >= 4 && <circle cx="155" cy="82" r="20" fill="#ffffff" stroke={characterColor} strokeWidth="5" />}

      {/* [Etapa 5] Tronco / Cuerpo */}
      {stage >= 5 && (
        <line x1="155" y1="102" x2="155" y2="155" stroke={characterColor} strokeWidth="5" strokeLinecap="round" />
      )}

      {/* [Etapa 6] Brazo izquierdo */}
      {stage >= 6 && (
        <line x1="155" y1="115" x2="128" y2="138" stroke={characterColor} strokeWidth="5" strokeLinecap="round" />
      )}

      {/* [Etapa 7] Brazo derecho */}
      {stage >= 7 && (
        <line x1="155" y1="115" x2="182" y2="138" stroke={characterColor} strokeWidth="5" strokeLinecap="round" />
      )}

      {/* [Etapa 8] Pierna izquierda */}
      {stage >= 8 && (
        <line x1="155" y1="155" x2="132" y2="190" stroke={characterColor} strokeWidth="5" strokeLinecap="round" />
      )}

      {/* [Etapa 9] Pierna derecha + expresión de derrota (ojos en X) */}
      {stage >= 9 && (
        <>
          <line x1="155" y1="155" x2="178" y2="190" stroke={characterColor} strokeWidth="5" strokeLinecap="round" />
          {/* Ojo izquierdo (X) */}
          <line x1="146" y1="77" x2="151" y2="82" stroke={characterColor} strokeWidth="2.5" strokeLinecap="round" />
          <line x1="151" y1="77" x2="146" y2="82" stroke={characterColor} strokeWidth="2.5" strokeLinecap="round" />
          {/* Ojo derecho (X) */}
          <line x1="159" y1="77" x2="164" y2="82" stroke={characterColor} strokeWidth="2.5" strokeLinecap="round" />
          <line x1="164" y1="77" x2="159" y2="82" stroke={characterColor} strokeWidth="2.5" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}

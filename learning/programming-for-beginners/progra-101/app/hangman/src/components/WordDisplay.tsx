// ==========================================================================================================
// Componente WordDisplay: Tablero de Palabra Oculta y Contador de Intentos
// ==========================================================================================================
// [1] Define las 'Props' necesarias para mostrar el progreso actual del jugador
// [2] Renderiza la palabra con guiones y el indicador de intentos restantes
// ==========================================================================================================

interface Props {
  hiddenWord: string;
  attempts: number;
  maxAttempts: number;
}

export function WordDisplay({ hiddenWord, attempts, maxAttempts }: Props) {
  return (
    <>
      <h3>{hiddenWord}</h3>
      <h3>
        Intentos: {attempts} / {maxAttempts}
      </h3>
    </>
  );
}

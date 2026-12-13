// ==========================================================================================================
// Componente GameStatus: Banner Condicional de Victoria o Derrota
// ==========================================================================================================
// [1] Evalúa las banderas 'hasWon' y 'hasLost' para renderizar el mensaje correspondiente
// [2] Retorna 'null' mientras la partida sigue en curso para evitar nodos vacíos en el DOM
// ==========================================================================================================

interface Props {
  hasWon: boolean;
  hasLost: boolean;
  secretWord: string;
}

export function GameStatus({ hasWon, hasLost, secretWord }: Props) {
  if (!hasWon && !hasLost) return null;

  return <h2>{hasLost ? `Perdió, la palabra era: ${secretWord}` : 'Felicidades, usted ganó'}</h2>;
}

// ==========================================================================================================
// Custom Hook (useHangman): Encapsulación de Lógica y Estado del Juego del Ahorcado
// ==========================================================================================================
// [1] Define constantes de juego y gestiona los estados principales con 'useState'
// [2] Calcula estados derivados ('hiddenWord', 'hasLost', 'hasWon', 'isGameOver')
// [3] Expone acciones puras y controladas ('checkLetter', 'startNewGame') hacia la interfaz
// [4] Nota técnica: Separar la lógica en un Custom Hook mantiene los componentes limpios y declarativos
// ==========================================================================================================

import { useState } from 'react';
import { getRandomWord } from '../helper/randomWord';

// ==========================================================================================================
// [1] Constantes y Configuración del Juego
// ==========================================================================================================

export const MAX_ATTEMPTS: number = 9;

export function useHangman() {
  const [word, setWord] = useState<string>(() => getRandomWord());
  const [attempts, setAttempts] = useState<number>(0);
  const [guessedLetters, setGuessedLetters] = useState<string[]>([]);

  // ==========================================================================================================
  // [2] Estados Derivados
  // ==========================================================================================================

  const hiddenWord: string = word
    .split('')
    .map((char: string) => (guessedLetters.includes(char) ? char : '_'))
    .join(' ');

  const hasLost: boolean = attempts >= MAX_ATTEMPTS;
  const hasWon: boolean = !hiddenWord.includes('_');
  const isGameOver: boolean = hasLost || hasWon;

  // ==========================================================================================================
  // [3] Manejadores de Acción
  // ==========================================================================================================

  // Verifica si la letra pertenece a la palabra y actualiza intentos o aciertos
  const checkLetter = (letter: string): void => {
    if (isGameOver || guessedLetters.includes(letter)) return;

    setGuessedLetters((prevLetters: string[]) => [...prevLetters, letter]);

    if (!word.includes(letter)) {
      setAttempts((prevAttempts: number) => Math.min(prevAttempts + 1, MAX_ATTEMPTS));
    }
  };

  // Reinicia el tablero con una nueva palabra aleatoria
  const startNewGame = (): void => {
    setWord(getRandomWord());
    setAttempts(0);
    setGuessedLetters([]);
  };

  return {
    word,
    hiddenWord,
    attempts,
    maxAttempts: MAX_ATTEMPTS,
    guessedLetters,
    hasLost,
    hasWon,
    isGameOver,
    checkLetter,
    startNewGame,
  };
}

// ==========================================================================================================
// Juego del Ahorcado (Hangman) en React y TypeScript: Ensamblador Principal
// ==========================================================================================================
// [1] Consume el Custom Hook 'useHangman' para obtener el estado y las acciones del juego
// [2] Orquesta los componentes visuales modulares importados desde el archivo barril './components'
// [3] Nota técnica: Un 'App.tsx' delgado facilita escalar la aplicación sin mezclar lógica con vista
// ==========================================================================================================

import { GameStatus, HangImage, Keyboard, WordDisplay } from './components';
import { useHangman } from './hooks/useHangman';

import './App.css';

// ==========================================================================================================
// [1] Componente Principal de la Aplicación (App)
// ==========================================================================================================

export function App() {
  // Extraemos estado derivado y manejadores de eventos desde nuestro Custom Hook
  const {
    word,
    hiddenWord,
    attempts,
    maxAttempts,
    guessedLetters,
    hasLost,
    hasWon,
    isGameOver,
    checkLetter,
    startNewGame,
  } = useHangman();

  // ==========================================================================================================
  // [2] Renderizado Declarativo de Componentes Modulares
  // ==========================================================================================================

  return (
    <div className="App">
      <HangImage imageNumber={attempts} />

      <WordDisplay hiddenWord={hiddenWord} attempts={attempts} maxAttempts={maxAttempts} />

      <GameStatus hasWon={hasWon} hasLost={hasLost} secretWord={word} />

      <Keyboard guessedLetters={guessedLetters} isDisabled={isGameOver} onSelectLetter={checkLetter} />

      <br />

      <button onClick={startNewGame}>¿Nuevo juego?</button>
    </div>
  );
}

export default App;

// ==========================================================================================================
// Componente Keyboard: Teclado Interactivo del Alfabeto
// ==========================================================================================================
// [1] Renderiza la colección de letras disponibles deshabilitando las ya seleccionadas
// [2] Delega el evento de clic hacia la función 'onSelectLetter' recibida por props
// ==========================================================================================================

import { letters } from '../helper/letters';

interface Props {
  guessedLetters: string[];
  isDisabled: boolean;
  onSelectLetter: (letter: string) => void;
}

export function Keyboard({ guessedLetters, isDisabled, onSelectLetter }: Props) {
  return (
    <div>
      {letters.map((letter: string) => (
        <button
          key={letter}
          onClick={() => onSelectLetter(letter)}
          disabled={isDisabled || guessedLetters.includes(letter)}
        >
          {letter}
        </button>
      ))}
    </div>
  );
}

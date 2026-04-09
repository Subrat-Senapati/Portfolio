import { useState, useEffect } from 'react';

export function useTypewriter(words, speed = 100, pause = 2000) {
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const currentWord = words[wordIndex];
    let timeoutId;

    if (isDeleting) {
      if (text === '') {
        // Move state updates into the timeout to avoid cascading renders.
        timeoutId = setTimeout(() => {
          setIsDeleting(false);
          setWordIndex((prev) => (prev + 1) % words.length);
        }, speed);
      } else {
        timeoutId = setTimeout(() => setText(text.slice(0, -1)), speed / 2);
      }
    } else {
      if (text === currentWord) {
        timeoutId = setTimeout(() => setIsDeleting(true), pause);
      } else {
        timeoutId = setTimeout(() => setText(currentWord.slice(0, text.length + 1)), speed);
      }
    }

    return () => clearTimeout(timeoutId);
  }, [text, isDeleting, wordIndex, words, speed, pause]);

  return text;
}

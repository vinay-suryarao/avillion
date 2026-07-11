"use client";
import { useState, useEffect } from 'react';
import styles from './Typewriter.module.css';

export default function Typewriter({ 
  phrases, 
  typingSpeed = 80, 
  deletingSpeed = 40, 
  pauseTime = 2000 
}) {
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);

  useEffect(() => {
    const handleTyping = () => {
      const i = loopNum % phrases.length;
      const fullText = phrases[i];

      if (isDeleting) {
        setText(fullText.substring(0, text.length - 1));
      } else {
        setText(fullText.substring(0, text.length + 1));
      }
    };

    let typeSpeed = isDeleting ? deletingSpeed : typingSpeed;

    if (!isDeleting && text === phrases[loopNum % phrases.length]) {
      typeSpeed = pauseTime;
      setIsDeleting(true);
    } else if (isDeleting && text === '') {
      setIsDeleting(false);
      setLoopNum(loopNum + 1);
      typeSpeed = 500; // pause before starting next word
    }

    const timer = setTimeout(handleTyping, typeSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, phrases, typingSpeed, deletingSpeed, pauseTime]);

  return (
    <span className={styles.typewriter}>
      {text}
      <span className={styles.cursor}>|</span>
    </span>
  );
}

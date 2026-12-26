import { useEffect, useState } from 'react'

/** Cycles through `words`, typing and deleting like a terminal. */
export function useTypewriter(words: string[], typeSpeed = 85, deleteSpeed = 42, pause = 1900) {
  const [text, setText] = useState('')
  const [wordIndex, setWordIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (words.length === 0) return
    const word = words[wordIndex % words.length]

    if (!deleting && text === word) {
      const id = window.setTimeout(() => setDeleting(true), pause)
      return () => window.clearTimeout(id)
    }

    if (deleting && text === '') {
      setDeleting(false)
      setWordIndex((index) => (index + 1) % words.length)
      return
    }

    const id = window.setTimeout(
      () => {
        setText(word.slice(0, text.length + (deleting ? -1 : 1)))
      },
      deleting ? deleteSpeed : typeSpeed,
    )
    return () => window.clearTimeout(id)
  }, [text, deleting, wordIndex, words, typeSpeed, deleteSpeed, pause])

  return text
}

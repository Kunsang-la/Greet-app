import React, { useState, useEffect } from 'react'
import '../style/Hero.css'

export default function Hero() {
  const [text, setText] = useState('')
  const [input, setInput] = useState('')

  useEffect(() => {
    fetch('http://localhost:3000/api/greet')
      .then((r) => r.json())
      .then((d) => setText(d.message))
      .catch(() => setText('Error'))
  }, [])

  const update = () => {
    if (!input) return
    fetch('http://localhost:3000/api/update', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ data: input }),
    })
      .then(() => {
        setText(input)
        setInput('')
      })
      .catch(() => {})
  }

  return (
    <div className="hero">
      <h1>{text}</h1>
      <input value={input} onChange={(e) => setInput(e.target.value)}  />
      <button onClick={update}>Update</button>
    </div>
  )
}

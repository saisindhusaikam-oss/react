import React from 'react'
import './App.css'

function App() {
  const showHello = () => {
    alert('Hellooo......!')
  }

  return (
    <div className="container">
      <button onClick={showHello}>Hello World</button>
    </div>
  )
}

export default App

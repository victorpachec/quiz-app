import React from 'react'
import './Quiz.css'


const App = () => {
  return (
    <div className='container'>
      <h1>Quiz App</h1>
      <hr />
      <h2>1. qual e o personagen que cura vida no freefire</h2>
      <ul>
        <li>alok</li>
        <li>kelly</li>
        <li>rafael</li>
        <li>moco</li>
      </ul>
      <button>Proximo</button>
      <div className="index">1 de 5 questões</div>
    </div>
  )
}

export default App
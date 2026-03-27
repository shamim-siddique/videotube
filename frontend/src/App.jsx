import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import axios from 'axios'
import { useEffect } from 'react'

function App() {
  const [jokes, setJokes] = useState([])

  useEffect(() => {
    axios.get('/api/jokes')
      .then((res) => setJokes(res.data))
      .catch((err) => console.log(err))
  }, [])
  
  return (
    <>
      <p>Jokes: {jokes.length}</p>
      {jokes?.map((joke) => (
        <li key={joke.id}>{joke.title}</li>
      ))}
    </>
  )
}

export default App

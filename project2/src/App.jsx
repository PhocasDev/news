
import { Routes, Route, Link } from 'react-router-dom'
import Home from './Components/Home'
import Paragraph from './Components/Paragraph'
import Title from './Components/Title'
import ManyComponets from './Components/ManyComponets'
import Componets2 from './Components/Componets2'
import Paragraph2 from './Components/Paragraph2'

function App() {
  
  return (
    <div className='justify-center'>
      
      <Home/>
      <Paragraph/>
      <Title/>
      <ManyComponets/>
      <Componets2/>
      <Paragraph2/>
    </div>
  )
}

export default App


import { Routes,Route, BrowserRouter } from 'react-router'
import Navbar from './Components/Navbar'
import Home from './Components/Home'
import Hello from './Components/Pages/Hello'

function App() {
  
  return (
    <>
   
   
   <Navbar/>
   <Routes>
    <Route path='/' element = {<Home/>}/>
     <Route path='/services' element={<Hello />} />
    </Routes> 
   
     <Hello/>
    </>
  )
}

export default App

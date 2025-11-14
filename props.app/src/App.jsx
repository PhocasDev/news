import { useState } from 'react'
import ProfileCard from './Components.jsx/ProfileCard'
import ProductItem from './Components.jsx/ProductItem'
import GreetingMessage from './Components.jsx/GreetingMessage'
import CustomButton from './Components.jsx/CustomButton'
import StudentScore from './Components.jsx/StudentScore'
import CounterApp from './Components/CounterApp'
import Toggle from './Components/Toggle'
import Tracker from './Components/Tracker'
function App() {


  return (
    <>
      <div className="ml-10 mb-10">
        <div className='grid grid-cols-3 mb-10'>
          <ProfileCard
            name="Phocas"
            age={17}
            bio="I love leaning and coding" />

          <ProductItem
            title="shoes"
            
            
            imageUrl="https://picsum.photos/200 " />
          
          <ProductItem
            title="Smart Tv"
            price={500}
            imageUrl="https://picsum.photos/201" />
        </div>
        <div className='grid grid-cols- mb-20'>
          <h1>Greeting Phocas</h1>
          <GreetingMessage
            username="uncle" />
          <GreetingMessage
            username="Aime" />
          <GreetingMessage
            username="Diane" />
          <h1>Custom Button</h1>
        </div>
        <div className='grid grid-cols-4'>
          <CustomButton label="Click Me" />
          <CustomButton label="Buy Now" />
          <CustomButton label="Submit" />
          <CustomButton label="Learn More" />
        </div>
        <div className='grid grid-cols-5 mt-20'>
          <h2>Student Score</h2>
          <StudentScore
            name="Phocas" score={20} />
          <StudentScore
            name="Eric" score={90} />
          <StudentScore
            name="Isabber" score={10} />
          <StudentScore
            name="Addah" score={30} />
          <h1>Welcome to My App</h1>
          <CounterApp />
          <h1>state exercise</h1>
          <Toggle />
          <h1>Infom input Track</h1>
          <Tracker />
        </div>
      </div>

    </>
  )
}

export default App

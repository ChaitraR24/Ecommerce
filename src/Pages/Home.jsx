import React from 'react'
import HomePage from '../Components/Homepage/HomePage'
import Popular from '../Components/Popular/Popular'
import Offers from '../Components/Offers/Offers'
import SmartCollection from '../Components/SmartCollection/SmartCollection'
import About from '../Components/About/About'



const Home = () => {
  return (
    <div>
      <HomePage/>
      <Popular/>
      <Offers/>
      <SmartCollection/>
      <About/>
     
    </div>
  )
}

export default Home

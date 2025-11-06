import React from 'react'
import Home from './Components/Home'
import SecondPage from './Components/SecondPage'
import ThirdPage from './Components/ThirdPage'
import FourthSection from './Components/FourthSection'
import FooterSection from './Components/Footer'
import FifthPage from './Components/FifthPage'

const page = () => {
  return (
    <div className='w-full h-full overflow-x-hidden'>
      <Home/>
      <SecondPage/>
      <ThirdPage/>
      <FourthSection/>
      <FifthPage/>
     <FooterSection/>
    </div>
  )
}

export default page

import React from 'react'
import HeroSection from '../component/HeroSection'
import ShoseCategories from '../component/ShoseCategories'
import Whychoose from '../component/Whychoose'
import CallToAction from '../component/CallToAction'
import Gallary from '../component/Gallary'

export default function Home() {
  return (
    <div>
      <HeroSection/>
            <ShoseCategories/>
            <Whychoose />
            <CallToAction />
            <Gallary />
    </div>
  )
}

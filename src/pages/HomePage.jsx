import React from 'react'
import HomeSection from '../sections/HomeSection'
import ServiceSection from '../sections/ServiceSection'
import EventTypeSection from '../sections/EventTypeSection'
import CTASection from '../sections/CTASection'

const HomePage = () => {
  return (
    <div>
        <HomeSection/>
        <ServiceSection/>
        <EventTypeSection/>
        <CTASection/>
    </div>
  )
}

export default HomePage
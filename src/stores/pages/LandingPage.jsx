import React from 'react'
import Navbar from '../components/Navbar'
import ExistingProducts from '../components/ExistingProducts'
import MobileDataPage from './MobileDataPage'
import Kitchen  from '../components/Kitchen'
const LandingPage=()=>{
    return(
        <div>
            <Navbar/>
            <ExistingProducts/>
            <Kitchen/>
            <MobileDataPage/>
        </div>
    )
}

export default LandingPage;
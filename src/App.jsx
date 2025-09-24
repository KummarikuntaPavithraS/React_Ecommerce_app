import React  from "react";
import './App.css'
import LandingPage from "./stores/pages/LandingPage";
import { Route ,Routes} from "react-router-dom";
import MobileDataPage from "./stores/pages/MobileDataPage";  
import WatchesPage from "./stores/pages/WatchesPage";
import ComputersPage from "./stores/pages/ComputersPage";
import FurniturePage from "./stores/pages/FurniturePage";
import MensWearPage from "./stores/pages/MensWearPage";
import WomanWearPage from "./stores/pages/WomanWearPage";
import MobileSingle from "./singles/MobileSingle";
import UserCart from "./stores/UserCart"

const App=()=>{
return(
  <div>
    <Routes>
      <Route path='/' element ={ <LandingPage/>}/>
      <Route path='/Watches' element={<WatchesPage/>}/>
      <Route path='/mobiles' element={<MobileDataPage/>}/>
      <Route path='/ComputersPage' element={<ComputersPage/>}/>
      <Route path='/FurniturePage' element={<FurniturePage/>}/>
      <Route path='/MensWearPage' element={<MensWearPage/>}/>
      <Route path='/WomanWearPage' element={<WomanWearPage/>}/>
      <Route path='/mobiles/:id' element={<MobileSingle/>}/>
      <Route path='/Cart' element={<UserCart/>}/>
    </Routes>
  </div>
)
}

export default App;
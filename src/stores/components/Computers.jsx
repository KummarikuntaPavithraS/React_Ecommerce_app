import React from "react";
import { computerData } from '../data/computers'
const Computers = () => {
   const firstFiveComputers= computerData.slice(0,5);
       return (
        <>
        <h2>Computers</h2>
           <div className="proSection">
               {
                   firstFiveComputers.map((item,index) => {
                       return (
                           <div className="imgBox" key={index}>
                               <img className='proImage' src={item.image} alt={item.model} />
                           </div>
                       )
                   })
               }
           </div>
           </>
    )
}

export default Computers;
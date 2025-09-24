import React from "react";
import { menData } from '../data/men'
const Men = () => {
   const firstFiveMen= menData.slice(0,5);
       return (
        <>
        <h2>Mens Fashion</h2>
           <div className="proSection">
               {
                   firstFiveMen.map((item,index) => {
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

export default Men;
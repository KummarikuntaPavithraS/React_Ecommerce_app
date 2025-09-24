import React from "react";
import { furnitureData } from '../data/furniture'
const Furniture = () => {
   const firstFiveFurniture= furnitureData.slice(0,5);
       return (
        <>
        <h2>Furniture</h2>
           <div className="proSection">
               {
                   firstFiveFurniture.map((item,index) => {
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

export default Furniture;
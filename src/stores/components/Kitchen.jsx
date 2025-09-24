import React from "react";
import { kitchenData } from '../data/kitchen'

const Kitchen = () => {
    const FirstFiveKitchens = kitchenData.slice(0, 5);
    return (
        <>
        <h2>Kitchen</h2>
        <div className="proSection">
            {
                FirstFiveKitchens.map((item, index) => {
                  return(
                    <div className="imgBox">
                        <img className="proImage" src={item.image}/>
                    </div>
                  )
                })
            }
        </div>
        </>
    )
}

export default Kitchen;
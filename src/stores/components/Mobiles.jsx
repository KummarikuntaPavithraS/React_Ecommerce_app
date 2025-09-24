import React from "react";
import { mobileData } from '../data/mobiles'

const Mobiles = () => {

const firstFiveMObiles= mobileData.slice(0,5);
    return (
        <>
        <h2 className="proTitle">Mobiles</h2>
        <div className="proSection">
            {
                firstFiveMObiles.map((item,index) => {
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

export default Mobiles;
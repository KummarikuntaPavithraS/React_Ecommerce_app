import React from "react";
import { womanData } from '../data/woman'
const Womans = () => {
    const firstFiveWomans = womanData.slice(0, 5);
    return (
        <>
            <div className="proTitle">
                <h2>Woman Dressing</h2>
                <div className="proSection">
                    {
                        firstFiveWomans.map((item, index) => {
                            return (
                                <div className="imgBox" key={index}>
                                    <img className='proImage' src={item.image} alt={item.model} />
                                </div>
                            )
                        })
                    }
                </div>
            </div>
        </>
    )
}

export default Womans;
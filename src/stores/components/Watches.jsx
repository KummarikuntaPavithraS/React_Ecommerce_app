import React from "react";
import { watchData } from '../data/watch'

const Watches = () => {

    const firstFiveWatches = watchData.slice(0, 5);
    return (
        <>
            <div>
                <h2 className="proTitle">Watches</h2>
                <div className="proSection">
                    {
                        firstFiveWatches.map((item, index) => {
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

export default Watches;
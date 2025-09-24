import React from "react";
import { acData } from '../data/ac'

const Acs = () => {
    const FirstFiveAcs = booksData.slice(0, 5);
    return (
        <>
        <h2>Books</h2>
        <div className="proSection">
            {
                FirstFiveAcs.map((item, index) => {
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

export default Acs;
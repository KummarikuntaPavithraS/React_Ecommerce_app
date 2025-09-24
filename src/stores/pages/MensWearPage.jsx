import React from "react";
import { menData } from "../data/men";

const MensWearPage = () => {
    return (
        <div className='pageSection'>
            {
                menData.map((item) => {
                    return (
                        <div>
                            <div>
                                <img src={item.image} />
                            </div>
                            <div className="proModel">
                                {item.company},{item.model}
                                </div>
                        </div>
                    )
                })
            }
        </div>
    )

}

export default MensWearPage;
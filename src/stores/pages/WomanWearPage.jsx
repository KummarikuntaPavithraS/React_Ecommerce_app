import React from "react";
import { womanData } from "../data/woman";

const WomanWearPage = () => {
    return (
        <div className='pageSection'>
            {
                womanData.map((item) => {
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

export default WomanWearPage;
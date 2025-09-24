import React from "react";
import { furnitureData } from "../data/furniture";

const FurniturePage = () => {
    return (
        <div className='pageSection'>
            {
                furnitureData.map((item) => {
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

export default FurniturePage;
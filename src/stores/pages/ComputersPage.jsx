import React from "react";
import { computerData } from "../data/computers";

const ComputersPage = () => {
    return (
        <div className='pageSection'>
            {
                computerData.map((item) => {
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

export default ComputersPage;
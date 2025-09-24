import React from "react";
import { watchData } from "../data/watch";

const WatchesPage = () => {
    return (
        <div className='pageSection'>
            {
                watchData.map((item) => {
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

export default WatchesPage;
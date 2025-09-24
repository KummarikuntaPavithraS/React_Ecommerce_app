import React from 'react'
import speakerData from '../data/speaker'

const Speakers = () => {
    const FirstFiveSpeakers = speakerData.slice(0, 5)
    return (
        <>
            <h1 className="proTitle">Speakers</h1>
            <div className='proSection'>
                {
                    FirstFiveSpeakers.map((item,index)=>{
                        return(
                            <div className='imgBox'>
                                <img className='proImage' src={item.img}/>
                            </div>
                        )
                    })
                }
            </div>
        </>
    )
}

export default Speakers;
import React from 'react'
import tvData from '../data/tv'

const tvs = () => {
    const FirstFiveTvs = tvData.slice(0, 5)
    return (
        <>
            <div>
                <h1 className="proTitle">Tv's</h1>
                <div className='proSection'>
                    {
                        FirstFiveTvs.map((item, index) => {
                            return (
                                <div className='imgBox'>
                                    <img className='proImage' src={item.img} />
                                </div>
                            )
                        })
                    }
                </div>
            </div>
        </>
    )
}
export default tvs;
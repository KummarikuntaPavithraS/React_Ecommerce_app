import React from "react";
import { booksData } from '../data/books'

const Books = () => {
    const FirstFiveBooks = booksData.slice(0, 5);
    return (
        <>
        <h2>Books</h2>
        <div className="proSection">
            {
                FirstFiveBooks.map((item, index) => {
                  return(
                    <div className="imgBox" key="index">
                        <img className="proImage" src={item.image}/>
                    </div>
                  )
                })
            }
        </div>
        </>
    )
}

export default Books;
import React from "react";
import { Link } from "react-router-dom"
import UserCart from "../UserCart";
import { useCart } from "../context/CartContext";
const Navbar = () => {
    const {cartItems} =useCart()
    return (
        <>
            <div className="navSection">
                <div className="title">
                    <h2>E-Mart</h2>
                </div>
                <div className="search">
                    <input type="text" placeholder="Search..." />
                </div>
                <div className="user">
                    <div className="user-detail"> SignIn/SignOut  </div>
                    <Link to='/Cart'>
                    <div className="cart"> Cart 
                        <span>
                            {cartItems.length}
                        </span>
                    </div>
                    </Link>
                </div>
            </div>
            <div className="subMenu">
                <ul>
                    <Link to='/mobiles'>
                        <li>Mobiles</li>
                    </Link>
                    <Link to='/Watches'>
                        <li>Watches</li>
                    </Link>
                    <Link to='/ComputersPage'>
                    <li>Computers</li>
                    </Link>
                    <Link to='/FurniturePage'>
                    <li>Furniture</li>
                    </Link>
                    <Link to='/MensWearPage'>
                    <li>Men Fashion</li>
                    </Link>
                    <Link to='/WomanWearPage'>
                    <li>Woman Dressing</li>
                    </Link>

                    <li>Books</li>
                    <li>Kitchen</li>
                    <li>Speakers</li>
                    <li>Fridge</li>
                    <li>AC</li>
                    <li>Tv's</li>
                </ul>
            </div>
        </>

    )
}

export default Navbar;
import "./Header.css";
import carticon from "../assets/images/icons/cart-icon.png";
import searchicon from "../assets/images/icons/search-icon.png";
import mobilelogowhite from "../assets/images/mobile-logo-white.png";
//racct has a componnet called link , it lets us go to another page without reloading
//unlike anchor tag
//replace a with LInk tag
//and href attribute to to
//link componenet also have nav link in it
//it adds class called active to orders link
import { NavLink } from "react-router";
export function Header({ cart }) {
  let totalQuantity = 0;
  cart.forEach((cartItem) => {
    totalQuantity += cartItem.quantity;
  });
  return (
    <div className="header">
      <div className="left-section">
        <NavLink to="/" className="header-link">
          <img className="logo" src="images/logo-white.png" />
          <img className="mobile-logo" src={mobilelogowhite} />
        </NavLink>
      </div>

      <div className="middle-section">
        <input className="search-bar" type="text" placeholder="Search" />

        <button className="search-button">
          <img className="search-icon" src={searchicon} />
        </button>
      </div>

      <div className="right-section">
        <NavLink className="orders-link header-link" to="/orders">
          <span className="orders-text">Orders</span>
        </NavLink>

        <NavLink className="cart-link header-link" to="/checkout">
          <img className="cart-icon" src={carticon} />
          <div className="cart-quantity">{totalQuantity}</div>
          <div className="cart-text">Cart</div>
        </NavLink>
      </div>
    </div>
  );
}

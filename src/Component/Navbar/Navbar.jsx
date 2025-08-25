import React, { useContext, useEffect, useState } from "react";
import "./Navbar.css";
import rocket from "../../assets/rocket.png";
import star from "../../assets/glowing-star.png";
import idButton from "../../assets/id-button.png";
import memo from "../../assets/memo.png";
import order from "../../assets/package.png";
import lock from "../../assets/locked.png";
import LinkwithIcon from "./LinkwithIcon";
import { Link, NavLink, useNavigate } from "react-router-dom";
import UserContext from "../../context/UserContext";
import CartContext from "../../context/CartContext";
import { getSuggestionsAPI } from "../../Services/productServices";

const Navbar = () => {
  let [search, setSearch] = useState("");
  let [suggestions, setSuggestions] = useState([]);
  let [selectedItem, setSelectedItem] = useState(-1);
  let navigate = useNavigate();
  let user = useContext(UserContext);
  let { cart } = useContext(CartContext);

  let handleSubmit = (e) => {
    e.preventDefault();
    if (search.trim() !== "") {
      navigate(`/products?search=${search.trim()}`);
    }
    setSuggestions([]);
  };
  let handleKeyDown = (e) => {
    if (selectedItem < suggestions.length) {
      if (e.key === "ArrowDown") {
        setSelectedItem((current) =>
          current === suggestions.length - 1 ? 0 : current + 1
        );
      } else if (e.key === "ArrowUp") {
        setSelectedItem((current) =>
          current === 0 ? suggestions.length - 1 : current - 1
        );
      } else if (e.ket === "Enter" && selectedItem > -1) {
        let suggestion = suggestions[selectedItem];
        navigate(`/products?search=${suggestion.title}`);
        setSearch("");
        setSuggestions([]);
      }
    } else {
      selectedItem(-1);
    }
  };

  useEffect(() => {
    let delaySuggestion = setTimeout(() => {
      if (search.trim() !== "") {
        getSuggestionsAPI(search)
          .then((res) => setSuggestions(res.data))
          .catch((err) => console.log(err));
      } else {
        setSuggestions([]);
      }
    }, 300);

    return () => clearTimeout(delaySuggestion);
  }, [search]);
  return (
    <nav className="align_center navbar">
      <div className="align_center">
        <h1 className="navbar_heading">CartWish</h1>
        <form className="align_center Navbar-form" onSubmit={handleSubmit}>
          <input
            type="text"
            className="navbar_search"
            placeholder="search Product"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button type="submit" className="search_button">
            Search
          </button>
          {suggestions.length > 0 && (
            <ul className="search_result">
              {suggestions.map((suggestion, index) => (
                <li
                  className={
                    selectedItem === index
                      ? "search_suggestion_link active"
                      : "search_suggestion_link"
                  }
                  key={suggestion._id}
                >
                  <Link
                    to={`/products?search=${suggestion.title}`}
                    onClick={() => {
                      setSearch(suggestion.title);
                      setSuggestions([]);
                    }}
                  >
                    {suggestion.title}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </form>
      </div>
      <div className="navbar_link align_center">
        <LinkwithIcon title="Home" link="/" emoji={rocket} />
        <LinkwithIcon title="Products" link="/products" emoji={star} />
        {!user && (
          <>
            {" "}
            <LinkwithIcon title="LogIn" link="/login" emoji={idButton} />
            <LinkwithIcon title="SignUp" link="/signup" emoji={memo} />
          </>
        )}
        {user && (
          <>
            {" "}
            <LinkwithIcon title="My Orders" link="/myorders" emoji={order} />
            <LinkwithIcon title="Logout" link="/logout" emoji={lock} />
            <NavLink to="/cart" className="align_center">
              Cart {""}{" "}
              <p className="align_center cart_counts">{cart.length}</p>
            </NavLink>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;

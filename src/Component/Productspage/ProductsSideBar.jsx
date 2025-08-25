import React, { useEffect, useState } from "react";
import "./ProductsSideBar.css";
import LinkwithIcon from "../Navbar/LinkwithIcon";
import useData from "../../hooks/useData";

const ProductsSideBar = () => {
  let { data: categories, error } = useData("/category");

  return (
    <aside className="products_sidebar">
      <h2>Category</h2>
      <div className="Category_link">
        {error && <em className="form_error">{error}</em>}
        {categories &&
          categories.map((category) => (
            <LinkwithIcon
              key={category._id}
              id={category._id}
              title={category.name}
              link={`/products?category=${category.name}`}
              emoji={`http://localhost:5000/category/${category.image}`}
              sidebar={true}
            />
          ))}
      </div>
    </aside>
  );
};

export default ProductsSideBar;

import React, { useState, useEffect } from "react";
import "./ProductsList.css";
import Productcard from "./Productcard";
import useData from "../../hooks/useData";
import ProductcardSkeleton from "./ProductcardSkeleton";
import { useSearchParams } from "react-router-dom";
import Pagination from "../Common/Pagination";

const ProductsList = () => {
  let [page, setPages] = useState(1);
  let [sortBy, setSortBy] = useState("");
  let [sortedProduct, setSortedProduct] = useState([]);
  let [search, setSearch] = useSearchParams();
  let category = search.get("category");
  let searchQuery = search.get("search");

  let { data, error, isLoading } = useData(
    "/products",
    {
      params: {
        category,
        search: searchQuery,
        perPage: 9,
        page,
      },
    },
    [searchQuery, category, page]
  );

  useEffect(() => {
    setPages(1);
  }, [searchQuery, category]);
  let skeleton = [1, 2, 3, 4, 5, 6, 7, 8, 9];

  // USE FOR PAGINATION //
  // let handlePageChange = (page) => {
  //
  //    let currentParams = Object.fromEntries([...search]);
  //    setSearch({ ...currentParams, page: page });
  //  };
  // // use for infinite scroll
  const handlePageChange = (newPage) => {
    let currentParams = Object.fromEntries([...search]);

    // If newPage is provided, use it; otherwise increment current page
    if (newPage) {
      setSearch({ ...currentParams, page: newPage });
    } else {
      const currentPage = parseInt(currentParams.page || "0");
      setSearch({ ...currentParams, page: currentPage + 1 });
    }
  };

  useEffect(() => {
    let handleScroll = () => {
      let { scrollTop, clientHeight, scrollHeight } = document.documentElement;
      if (
        scrollTop + clientHeight >= scrollHeight - 1 &&
        !isLoading &&
        data &&
        page < data.totalPages
      ) {
        console.log("reached to bottom");
        setPages((prev) => prev + 1);
      }
    };
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, [data, isLoading]);

  useEffect(() => {
    if (data && data.products) {
      let products = [...data.products];

      if (sortBy === "price desc") {
        setSortedProduct(products.sort((a, b) => b.price - a.price));
      } else if (sortBy === "price asc") {
        setSortedProduct(products.sort((a, b) => a.price - b.price));
      } else if (sortBy === "rate desc") {
        setSortedProduct(
          products.sort((a, b) => b.reviews.rate - a.reviews.rate)
        );
      } else if (sortBy === "rate asc") {
        setSortedProduct(
          products.sort((a, b) => a.reviews.rate - b.reviews.rate)
        );
      } else {
        setSortedProduct(products);
      }
    }
  }, [sortBy, data]);

  return (
    <section className="products_list_section">
      <header className="align_center product_list_header">
        <h2>Products</h2>
        <select
          name="sort"
          className="products_sorting"
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="">Relevance</option>
          <option value="price dsc">price HIGH to LOW</option>
          <option value="price asc">price LOW to HIGH</option>
          <option value="rate dsc">Rate HIGh to LOW</option>
          <option value="rate asc">Rate LOW to HIGH</option>
        </select>
      </header>

      <div className="products_list">
        {error && <em className="form_error">{error}</em>}
        {data?.products &&
          sortedProduct.map((product) => (
            <Productcard key={product._id} product={product} />
          ))}
        {isLoading && skeleton.map((n) => <ProductcardSkeleton key={n} />)}
      </div>
      {/* {data?.totalProducts && (
        <Pagination
          totalPosts={data.totalProducts}
          postsPerPage={8}
          onClick={handlePageChange}
          currentPage={page}
        />
      )} */}
    </section>
  );
};

export default ProductsList;

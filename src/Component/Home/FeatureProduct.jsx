import React from "react";
import "./FeatureProduct.css";
import Productcard from "../Productspage/Productcard";
import useData from "../../hooks/useData";
import ProductcardSkeleton from "../Productspage/ProductcardSkeleton";

const FeatureProduct = () => {
  let { data, error, isLoading } = useData("/products/featured");
  let skeleton = [1, 2, 3];
  return (
    <section className="feature_products">
      <h2>Feature Product</h2>
      <div className="align_center feature_products_list">
        {error && <em className="form_error">{error}</em>}
        {data &&
          data.map((product) => (
            <Productcard key={product._id} product={product} />
          ))}
        {isLoading && skeleton.map((n) => <ProductcardSkeleton key={n} />)}
      </div>
    </section>
  );
};

export default FeatureProduct;

import React from "react";
import "./HomePage.css";
import HeroSection from "./HeroSection";
import mac from "../../assets/mac-system-cut.jfif";
import iphone from "../../assets/iphone-14-pro.webp";
import FeatureProduct from "./FeatureProduct";

const HomePage = () => {
  return (
    <div>
      {/* hero function */}
      <HeroSection
        title="But Iphon 14"
        subtitle="Experience the power of the latest iphone 14 with our most pro camera our."
        link="/product/681325b9961ca355afd81c01"
        image={iphone}
      />
      {/* product feature */}
      <FeatureProduct />
      {/* hero function */}
      <HeroSection
        title="Build the ultimate setup"
        subtitle="You can add studio Display and colour-matched Magic accessories to your bag after configure your Mac mini."
        link="/product/681325b9961ca355afd81c09"
        image={mac}
      />
    </div>
  );
};

export default HomePage;

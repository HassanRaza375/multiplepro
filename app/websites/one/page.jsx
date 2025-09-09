import React from "react";
import HeroSectionOne from "@/app/components/websites/HeroSectionOne";
import CustomersLogos from "@/app/components/websites/CustomersLogos";
import Products from "@/app/components/websites/Products";
import LatestWork from "@/app/components/websites/LatestWork";
import Testimonials from "@/app/components/websites/Testimonials";
const websiteOne = () => {
  return (
    <>
      <HeroSectionOne />
      <CustomersLogos />
      <Products />
      <LatestWork />
      <Testimonials />
    </>
  );
};

export default websiteOne;

import React from "react";
import Banner from "../../components/Home/Banner";
import RenderCategoriesOnHome from "../../components/Home/RenderCategoriesOnHome";
import RenderProductsOnHome from "../../components/Home/RenderProductsOnHome";
import HomeMainBanner from "../../components/Home/HomeMainBanner";
import ProductCarousel from "../../components/Home/ProductCarousel";
import RenderBrandsOnHome from "../../components/Home/RenderBrandsOnHome";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet";


const Home = () => {
  const navigate = useNavigate();
  return (
    <>
     <Helmet>
        <title>NexaHub.com | Home </title>
      </Helmet>
      <RenderCategoriesOnHome />
      <HomeMainBanner />
      <ProductCarousel
        heading="Featured Collection"
        fetchApi={`${import.meta.env.VITE_HOST_URI}/api/v1/product/featured-products`}
      />
      <RenderBrandsOnHome />
      <RenderProductsOnHome
        heading="Best Deals on Smartphones"
        fetchApi={`${import.meta.env.VITE_HOST_URI}/api/v1/product/productsByCategory/mobiles`}
      />
      <ProductCarousel
        heading="Trendy Laptops"
        fetchApi={`${import.meta.env.VITE_HOST_URI}/api/v1/product/productsByCategory/Laptops`}
      />

      <div className="grid md:grid-cols-4  grid-cols-2 px-5">
        <img
        className="cursor-pointer object-contain"
        onClick={()=>navigate("/product/Pad-Pro-5G")}
          src="https://res.cloudinary.com/dwanfti2a/image/upload/v1725388808/dmoupli3b8mhdmp0inaa.jpg"
          alt="banner-1"
        />
        <img
         className="cursor-pointer object-contain"
         onClick={()=>navigate("/product/Galaxy-Tab-S9")}
          src="https://res.cloudinary.com/dwanfti2a/image/upload/v1725388808/dc5l5oqhdwitfwzy9ejx.jpg"
          alt="banner-2"
        />
        <img
         className="cursor-pointer object-contain"
         onClick={()=>navigate("/product/Wanderer-Smart-Kid's")}
          src="https://res.cloudinary.com/dwanfti2a/image/upload/v1725388808/imlghu4m09pbz7cudkhk.jpg"
          alt="banner-3"
        />
        <img
         className="cursor-pointer object-contain"
         onClick={()=>navigate("/product/Envy-x360")}
          src="https://res.cloudinary.com/dwanfti2a/image/upload/v1725388808/e7qjinb8svv7utwgcacu.jpg"
          alt="banner-4"
        />
      </div>

      <Banner />
    </>
  );
};

export default Home;

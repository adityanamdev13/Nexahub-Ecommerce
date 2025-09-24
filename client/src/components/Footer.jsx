import React from "react";
import { MdKeyboardArrowRight } from "react-icons/md";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";


const Footer = () => {

  
  const navigate = useNavigate();


  const handleClick =()=>{
          window.scroll(0,0);
  }

  return (
    <footer className=" bg-A p-2 border-t border-gray-700   md:px-10 ">
      <div className="flex items-start justify-between flex-wrap gap-8 text-gray-400 md:p-8 p-4">
        <div>
          <h5 className=" text-xl font-bold font-serif">Information</h5>
          <ul className="p-1">
            <li className="flex items-center gap-1">
              <MdKeyboardArrowRight />
              <Link to="/privacy-policy"onClick={handleClick()}>
                Privacy Policy
              </Link>
            </li>

            <li className="flex items-center gap-1">
              <MdKeyboardArrowRight />
              <Link to="/shipping-policy"onClick={handleClick()}>
                Shipping Policy
              </Link>
            </li>

            <li className="flex items-center gap-1">
              <MdKeyboardArrowRight />
              <Link to="/terms-and-conditions"onClick={handleClick()}>
                Terms of Service
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h5 className=" text-xl font-bold font-serif">Account</h5>
          <ul className="p-1">
            <li className="flex items-center gap-1">
              <MdKeyboardArrowRight />
              <Link to="all-brands" onClick={handleClick()}>
                All Brands
              </Link>
            </li>

            <li className="flex items-center gap-1"onClick={handleClick()}>
              <MdKeyboardArrowRight />
              <Link to="/about">
                About Us
              </Link>
            </li>

            <li className="flex items-center gap-1">
              <MdKeyboardArrowRight />
              <Link to="contact" onClick={handleClick()} >
                Contact Us
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h5 className=" text-xl font-bold font-serif">Quick Links</h5>
          <ul className="p-1">
            <li className="flex items-center gap-1">
              <MdKeyboardArrowRight />
              <Link to="/category/laptops"  onClick={handleClick()}>
                Laptops
              </Link>
            </li>

            <li className="flex items-center gap-1">
              <MdKeyboardArrowRight />
              <Link to="/category/watches" onClick={handleClick()}>
               Watches
              </Link>
            </li>

            <li className="flex items-center gap-1">
              <MdKeyboardArrowRight />
              <Link to="/category/mobiles"onClick={handleClick()}>
                Mobiles
              </Link>
            </li>

            <li className="flex items-center gap-1">
              <MdKeyboardArrowRight />
              <Link to="/category/smart-tv" onClick={handleClick()}>
              Smart TV's
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="p-3 my-3 bg-B border-t rounded-b-2xl border-gray-600 text-gray-300 text-center">
        <Link
          to="/"
          className="text-5xl md:text-3xl font-bold transition-transform transform  hover:scale-110"
        >
          <span className="font-serif text-red-600">Nexa</span>
          <span>Hub</span>
        </Link>
        <div className="">
        <p className=" border-t  border-gray-700">
          &copy;{new Date().getFullYear()}, NexaHub.com, Inc. All rights
          reserved.
        </p>
        </div>
       
      </div>
    </footer>
  );
};

export default Footer;

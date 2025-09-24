import React, { useState } from "react";
import { ImSpinner2 } from "react-icons/im";
import {
  FaHeadset,
  FaFacebookF,
  FaTwitter,
  FaWhatsapp,
  FaHeart,
  FaUser,
  FaShoppingCart,
  FaCaretDown,
  FaSignOutAlt,
} from "react-icons/fa";
import {
  RiHome2Line,
  RiStore2Line,
  RiInformationLine,
  RiContactsLine,
} from "react-icons/ri";
import { TbMail } from "react-icons/tb";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/auth";
import { useSearch } from "../context/search";
import { useWishlist } from "../context/wishlist";
import { useCart } from "../context/cart";
import toast from "react-hot-toast";
import axios from "axios";

const Navbar = () => {
  const [auth, setAuth] = useAuth();
  const [values, setValues] = useSearch()
  const[loading,setLoading]=useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const navigate = useNavigate();
  const { wishlistItems } = useWishlist();
  const { cartItems } = useCart();

  const handleLogout = () => {
    setAuth({ user: null, token: null });
    localStorage.removeItem("auth");
    toast.success("Logout Successful");
    navigate("/");
  };


  const handleSubmit = async (e) => {
    e.preventDefault();
    if(!values.keyword){
      toast.error("Please enter a valid input")
    }
    try {
      setLoading(true);
      const { data } = await axios.get(
        `${import.meta.env.VITE_HOST_URI}/api/v1/product/search/${values.keyword}`
      );
      setValues({ ...values, results: data.products,query:values.keyword, keyword: '' });
      setLoading(false);
      navigate("/search");
    } catch (error) {
      console.log(error);
    }finally{
      setLoading(false);
    }
  };



  return (
    <header>
      {/* Upper Navbar */}
      <div className="flex items-center justify-between px-5 py-2 text-gray-300 bg-A border-b  border-gray-700 dark:border-yellow-400 dark:bg-C dark:text-black">
        <div className="flex items-center gap-5">
          <a href="tel:8120544147" className="flex items-center gap-1 ">
            <FaHeadset size={20} />
            <span className="hidden md:block hover:text-blue-600">
              8120544147
            </span>
          </a>
          <a
            href="mailto:mrnamdev1372000@gmail.com"
            className="flex items-center gap-1"
          >
            <TbMail size={20} />
            <span className="hidden md:block hover:text-blue-600">
              nexahub@gmail.com
            </span>
          </a>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="https://www.facebook.com/aditya.namdev.1420"
            className="flex items-center gap-1 pt-1 hover:text-blue-600"
          >
            <FaFacebookF size={18} />
          </a>
          <a
            href="https://x.com/?lang=en"
            className="flex items-center gap-1 pt-1 hover:text-blue-600"
          >
            <FaTwitter size={18} />
          </a>
          <a
            href="https://wa.me/8120544147"
            className="flex items-center gap-1 pt-1 hover:text-blue-600"
          >
            <FaWhatsapp size={18} />
          </a>
        </div>
      </div>

      {/* Middle NavBar */}
      <div className="md:flex items-center justify-between px-5 py-4 text-gray-300 bg-A border-b dark:border-yellow-400 border-gray-700 dark:bg-E dark:text-black">
        <div className="md:flex items-center text-center justify-between md:gap-10">
          <Link
            to="/"
            className="text-5xl md:text-3xl font-bold transition-transform transform  hover:scale-110"
          >
            <span className="font-serif text-red-600">Nexa</span>
            <span>Hub</span>
          </Link>

          <div>
            <form role="search" className="flex items-center gap-3 justify-center " onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Search Product here..."
                className=" rounded-md h-8 px-3 outline-none text-gray-700 placeholder:text-gray-500"
                value={values.keyword}
                onChange={(e) => setValues({ ...values, keyword: e.target.value })}
              />
              <button className="border border-blue-500 text-blue-500 px-4 py-[6px] disabled:bg-gray-600 disabled:hover:bg-gray-600 disabled:border-gray-600 disabled:text-white rounded-md hover:bg-blue-600 hover:border-blue-600 hover:text-white" type="submit" disabled={loading}>
                {loading ? <><ImSpinner2 className="animate-spin"/></> : "Search"}
              </button>
            </form>
          </div>
        </div>

        <div className="flex items-center md:gap-5 gap-3 justify-center mt-4 md:mt-0 ">
          <Link to="/wishlist" className="flex items-center gap-1">
            <FaHeart size={23} />
            <span className="hover:text-blue-600">
              Wishlist({wishlistItems.length})
            </span>
          </Link>
          {auth.user ? (
            <div className="relative">
              <div
                className="flex items-center gap-1 cursor-pointer"
                onClick={() => setDropdownOpen(!dropdownOpen)}
              >
                <img
                  src={
                    auth?.user?.profilePicture === ""
                      ? "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png"
                      : auth?.user?.profilePicture ||
                        "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png"
                  }
                  alt={auth?.user?.fullname}
                  className="w-10 h-10 object-cover rounded-full"
                />
                <span className="flex items-center gap-1">
                  Hi, {auth?.user?.fullname.split(" ")[0]}
                  <FaCaretDown />
                </span>
              </div>

              {dropdownOpen && (
                <div className="absolute z-50  mt-2 ml-8 border w-40 text-sm bg-white text-black rounded-lg shadow-lg ">
                  {auth.user.role === "ADMIN" ? (
                    <Link
                      to="/manage-products"
                      className="block border-b-2 px-4 py-2 hover:bg-gray-100 hover:rounded-t-lg"
                      onClick={() => setDropdownOpen(false)}
                    >
                      Admin Panel
                    </Link>
                  ) : null}
                  <Link
                    to="/profile"
                    className="block border-b-2 px-4 py-2 hover:bg-gray-100 hover:rounded-t-lg "
                    onClick={() => setDropdownOpen(false)}
                  >
                    My Profile
                  </Link>
                  <Link
                    to="my-orders"
                    className="block border-b-2 px-4 py-2 hover:bg-gray-100"
                    onClick={() => setDropdownOpen(false)}
                  >
                    My Orders
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="block w-full text-left px-4 py-2 hover:bg-gray-100 hover:rounded-b-lg"
                  >
                    Logout
                    <FaSignOutAlt className="inline-block ml-2" />
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              className="flex items-center gap-1"
              onClick={() => navigate("/login")}
            >
              <FaUser size={23} />
              <span className="hover:text-blue-600">Login/Signup</span>
            </button>
          )}
          <Link to="/cart" className="flex items-center gap-1">
            <FaShoppingCart size={23} />
            <span className="hover:text-blue-600">
              Cart({cartItems.length})
            </span>
          </Link>
        </div>
      </div>

      {/* Bottom Navbar */}
      <nav className="flex flex-wrap items-center px-5 py-5  text-white bg-B gap-5 justify-center dark:bg-[#ffa41c] dark:text-black">
        <NavLink to="/" className="flex items-center  gap-1 ">
          <RiHome2Line size={23} />
          <span className="hover:text-blue-600">Home</span>
        </NavLink>
        <NavLink to="/store" className="flex items-center  gap-1">
          <RiStore2Line size={23} />
          <span className="hover:text-blue-600">Our Store</span>
        </NavLink>
        <NavLink to="/about" className="flex items-center  gap-1">
          <RiInformationLine size={23} />
          <span className="hover:text-blue-600">About Us</span>
        </NavLink>
        <NavLink to="/contact" className="flex items-center  gap-1">
          <RiContactsLine size={23} />
          <span className="hover:text-blue-600">Contact Us</span>
        </NavLink>
      </nav>
    </header>
  );
};

export default Navbar;

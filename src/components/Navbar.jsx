// import { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import { useAppContext } from "../context/AppContext";
// import { assets } from "../assets/assets";
// import toast from "react-hot-toast";
// const Navbar = () => {
//   const [open, setOpen] = useState(false);
//   const {
//     user,
//     setUser,
//     showUserLogin,
//     setShowUserLogin,
//     navigate,
//     searchQuery,
//     setSearchQuery,
//     cartCount,
//     axios,
//   } = useAppContext();

//   const logout = async () => {
//     try {
//       const { data } = await axios.get("/api/user/logout");
//       if (data.success) {
//         setUser(null);
//         navigate("/");
//         toast.success(data.message);
//       } else {
//         toast.error(data.message);
//       }
//     } catch (error) {
//       toast.error(error.message);
//     }
//   };
//   useEffect(() => {
//     if (searchQuery.length > 0) {
//       navigate("/products");
//     }
//   }, []);
//   return (
//     <nav className="flex items-center justify-between px-6 md:px-16 lg:px-24 xl:px-32 py-4 border-b border-gray-300 bg-white relative transition-all">
//       <Link to="/">
//         <h2 className="text-2xl font-bold text-primary">GroceryHub</h2>
//       </Link>

//       {/* Desktop Menu */}
//       <div className="hidden sm:flex items-center gap-8">
//         <Link to={"/"}>Home</Link>
//         <Link to={"/products"}>All Products</Link>

//         <div className="hidden lg:flex items-center text-sm gap-2 border border-gray-300 px-3 rounded-full">
//           <input
//             onChange={(e) => setSearchQuery(e.target.value)}
//             className="py-1.5 w-full bg-transparent outline-none placeholder-gray-500"
//             type="text"
//             placeholder="Search products"
//           />
//           <svg
//             width="16"
//             height="16"
//             viewBox="0 0 16 16"
//             fill="none"
//             xmlns="http://www.w3.org/2000/svg"
//           >
//             <path
//               d="M10.836 10.615 15 14.695"
//               stroke="#7A7B7D"
//               stroke-width="1.2"
//               stroke-linecap="round"
//               stroke-linejoin="round"
//             />
//             <path
//               clip-rule="evenodd"
//               d="M9.141 11.738c2.729-1.136 4.001-4.224 2.841-6.898S7.67.921 4.942 2.057C2.211 3.193.94 6.281 2.1 8.955s4.312 3.92 7.041 2.783"
//               stroke="#7A7B7D"
//               stroke-width="1.2"
//               stroke-linecap="round"
//               stroke-linejoin="round"
//             />
//           </svg>
//         </div>

//         <div
//           onClick={() => navigate("/cart")}
//           className="relative cursor-pointer"
//         >
//           <svg
//             width="18"
//             height="18"
//             viewBox="0 0 14 14"
//             fill="none"
//             xmlns="http://www.w3.org/2000/svg"
//           >
//             <path
//               d="M.583.583h2.333l1.564 7.81a1.17 1.17 0 0 0 1.166.94h5.67a1.17 1.17 0 0 0 1.167-.94l.933-4.893H3.5m2.333 8.75a.583.583 0 1 1-1.167 0 .583.583 0 0 1 1.167 0m6.417 0a.583.583 0 1 1-1.167 0 .583.583 0 0 1 1.167 0"
//               stroke="#615fff"
//               stroke-linecap="round"
//               stroke-linejoin="round"
//             />
//           </svg>
//           <button className="absolute -top-2 -right-3 text-xs text-white bg-indigo-500 w-[18px] h-[18px] rounded-full">
//             {cartCount()}
//           </button>
//         </div>

//         {user ? (
//           <div className="relative group">
//             <img src={assets.profile_icon} alt="" className="w-10" />
//             <ul className="hidden group-hover:block absolute top-10 roght-0 bg-white shadow border border-gray-200 py-2 w-30 rounded-md z-40 text-sm">
//               <li
//                 onClick={() => navigate("/my-orders")}
//                 className="p-1.5 cursor-pointer"
//               >
//                 My Orders
//               </li>
//               <li className="cursor-pointer p-1.5" onClick={logout}>
//                 Logout
//               </li>
//             </ul>
//           </div>
//         ) : (
//           <button
//             onClick={() => {
//               setOpen(false);
//               setShowUserLogin(true);
//             }}
//             className="cursor-pointer px-8 py-2 bg-indigo-500 hover:bg-indigo-600 transition text-white rounded-full"
//           >
//             Login
//           </button>
//         )}
//       </div>
//       <div className="flex items-center gap-6 md:hidden">
//         <div
//           className="relative cursor-pointer"
//           onClick={() => navigate("/cart")}
//         >
//           <svg
//             width="18"
//             height="18"
//             viewBox="0 0 14 14"
//             fill="none"
//             xmlns="http://www.w3.org/2000/svg"
//           >
//             <path
//               d="M.583.583h2.333l1.564 7.81a1.17 1.17 0 0 0 1.166.94h5.67a1.17 1.17 0 0 0 1.167-.94l.933-4.893H3.5m2.333 8.75a.583.583 0 1 1-1.167 0 .583.583 0 0 1 1.167 0m6.417 0a.583.583 0 1 1-1.167 0 .583.583 0 0 1 1.167 0"
//               stroke="#615fff"
//               stroke-linecap="round"
//               stroke-linejoin="round"
//             />
//           </svg>
//           <button className="absolute -top-2 -right-3 text-xs text-white bg-indigo-500 w-[18px] h-[18px] rounded-full">
//             {cartCount()}
//           </button>
//         </div>
//         <button
//           onClick={() => (open ? setOpen(false) : setOpen(true))}
//           aria-label="Menu"
//           className="sm:hidden"
//         >
//           {/* Menu Icon SVG */}
//           <svg
//             width="21"
//             height="15"
//             viewBox="0 0 21 15"
//             fill="none"
//             xmlns="http://www.w3.org/2000/svg"
//           >
//             <rect width="21" height="1.5" rx=".75" fill="#426287" />
//             <rect x="8" y="6" width="13" height="1.5" rx=".75" fill="#426287" />
//             <rect
//               x="6"
//               y="13"
//               width="15"
//               height="1.5"
//               rx=".75"
//               fill="#426287"
//             />
//           </svg>
//         </button>
//       </div>

//       {/* Mobile Menu */}
//       <div
//         className={`${
//           open ? "flex" : "hidden"
//         } absolute top-[60px] left-0 w-full bg-white shadow-md py-4 flex-col items-start gap-2 px-5 text-sm md:hidden`}
//       >
//         <Link onClick={() => setOpen(false)} to={"/"}>
//           Home
//         </Link>
//         <Link onClick={() => setOpen(false)} to={"/products"}>
//           Products
//         </Link>

//         {user ? (
//           <div className="relative group">
//             <img src={assets.profile_icon} alt="" className="w-10" />
//             <ul className="hidden group-hover:block absolute top-10 roght-0 bg-white shadow border border-gray-200 py-2 w-30 rounded-md z-40 text-sm">
//               <li
//                 onClick={() => navigate("/my-orders")}
//                 className="p-1.5 cursor-pointer"
//               >
//                 My Orders
//               </li>
//               <li
//                 className="cursor-pointer p-1.5"
//                 onClick={() => {
//                   setUser(null);
//                   navigate("/");
//                 }}
//               >
//                 Logout
//               </li>
//             </ul>
//           </div>
//         ) : (
//           <button
//             onClick={() => {
//               setOpen(false);
//               setShowUserLogin(true);
//             }}
//             className="cursor-pointer px-8 py-2 bg-indigo-500 hover:bg-indigo-600 transition text-white rounded-full"
//           >
//             Login
//           </button>
//         )}
//       </div>
//     </nav>
//   );
// };

// export default Navbar;







import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import { assets } from "../assets/assets";
import toast from "react-hot-toast";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const {
    user,
    setUser,
    showUserLogin,
    setShowUserLogin,
    navigate,
    searchQuery,
    setSearchQuery,
    cartCount,
    axios,
  } = useAppContext();

  const logout = async () => {
    try {
      const { data } = await axios.get("/api/user/logout");
      if (data.success) {
        setUser(null);
        navigate("/");
        toast.success(data.message);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    if (searchQuery.length > 0) {
      navigate("/products");
    }
  }, [searchQuery, navigate]);

  return (
    <nav className="flex items-center justify-between px-6 md:px-16 lg:px-24 xl:px-32 py-4 border-b border-gray-300 bg-white relative transition-all">
      <Link to="/">
        <h2 className="text-2xl font-bold text-primary">GroceryHub</h2>
      </Link>

      {/* Desktop Menu */}
      <div className="hidden sm:flex items-center gap-8">
        <Link to={"/"}>Home</Link>
        <Link to={"/products"}>All Products</Link>

        {/* Company Dropdown */}
        <div className="relative group">
          <button className="flex items-center gap-1 hover:text-indigo-500 transition">
            Company
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          <div className="absolute top-6 left-0 hidden group-hover:block bg-white shadow-lg border border-gray-200 py-2 w-40 rounded-md z-50">
            <Link to="/about" className="block px-4 py-2 hover:bg-gray-100 hover:text-indigo-500 transition">About</Link>
            <Link to="/careers" className="block px-4 py-2 hover:bg-gray-100 hover:text-indigo-500 transition">Careers</Link>
            <Link to="/press" className="block px-4 py-2 hover:bg-gray-100 hover:text-indigo-500 transition">Press</Link>
            <Link to="/blog" className="block px-4 py-2 hover:bg-gray-100 hover:text-indigo-500 transition">Blog</Link>
            <Link to="/partners" className="block px-4 py-2 hover:bg-gray-100 hover:text-indigo-500 transition">Partners</Link>
          </div>
        </div>

        <div className="hidden lg:flex items-center text-sm gap-2 border border-gray-300 px-3 rounded-full">
          <input
            onChange={(e) => setSearchQuery(e.target.value)}
            className="py-1.5 w-full bg-transparent outline-none placeholder-gray-500"
            type="text"
            placeholder="Search products"
          />
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M10.836 10.615 15 14.695"
              stroke="#7A7B7D"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              clipRule="evenodd"
              d="M9.141 11.738c2.729-1.136 4.001-4.224 2.841-6.898S7.67.921 4.942 2.057C2.211 3.193.94 6.281 2.1 8.955s4.312 3.92 7.041 2.783"
              stroke="#7A7B7D"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <div
          onClick={() => navigate("/cart")}
          className="relative cursor-pointer"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 14 14"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M.583.583h2.333l1.564 7.81a1.17 1.17 0 0 0 1.166.94h5.67a1.17 1.17 0 0 0 1.167-.94l.933-4.893H3.5m2.333 8.75a.583.583 0 1 1-1.167 0 .583.583 0 0 1 1.167 0m6.417 0a.583.583 0 1 1-1.167 0 .583.583 0 0 1 1.167 0"
              stroke="#615fff"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <button className="absolute -top-2 -right-3 text-xs text-white bg-indigo-500 w-[18px] h-[18px] rounded-full">
            {cartCount()}
          </button>
        </div>

        {user ? (
          <div className="relative group">
            <img src={assets.profile_icon} alt="" className="w-10 cursor-pointer" />
            <ul className="hidden group-hover:block absolute top-10 right-0 bg-white shadow border border-gray-200 py-2 w-36 rounded-md z-40 text-sm">
              <li
                onClick={() => navigate("/my-orders")}
                className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
              >
                My Orders
              </li>
              <li
                onClick={() => {
                  if (user?.isSeller) {
                    navigate("/seller");
                  } else {
                    toast.error("You are not a seller");
                  }
                }}
                className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
              >
                Seller Dashboard
              </li>
              <li
                className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-red-600"
                onClick={logout}
              >
                Logout
              </li>
            </ul>
          </div>
        ) : (
          <button
            onClick={() => {
              setOpen(false);
              setShowUserLogin(true);
            }}
            className="cursor-pointer px-8 py-2 bg-indigo-500 hover:bg-indigo-600 transition text-white rounded-full"
          >
            Login
          </button>
        )}
      </div>

      <div className="flex items-center gap-6 md:hidden">
        <div
          className="relative cursor-pointer"
          onClick={() => navigate("/cart")}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 14 14"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M.583.583h2.333l1.564 7.81a1.17 1.17 0 0 0 1.166.94h5.67a1.17 1.17 0 0 0 1.167-.94l.933-4.893H3.5m2.333 8.75a.583.583 0 1 1-1.167 0 .583.583 0 0 1 1.167 0m6.417 0a.583.583 0 1 1-1.167 0 .583.583 0 0 1 1.167 0"
              stroke="#615fff"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <button className="absolute -top-2 -right-3 text-xs text-white bg-indigo-500 w-[18px] h-[18px] rounded-full">
            {cartCount()}
          </button>
        </div>
        <button
          onClick={() => (open ? setOpen(false) : setOpen(true))}
          aria-label="Menu"
          className="sm:hidden"
        >
          <svg
            width="21"
            height="15"
            viewBox="0 0 21 15"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect width="21" height="1.5" rx=".75" fill="#426287" />
            <rect x="8" y="6" width="13" height="1.5" rx=".75" fill="#426287" />
            <rect
              x="6"
              y="13"
              width="15"
              height="1.5"
              rx=".75"
              fill="#426287"
            />
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`${
          open ? "flex" : "hidden"
        } absolute top-[60px] left-0 w-full bg-white shadow-md py-4 flex-col items-start gap-2 px-5 text-sm md:hidden z-50`}
      >
        <Link onClick={() => setOpen(false)} to={"/"} className="py-2">
          Home
        </Link>
        <Link onClick={() => setOpen(false)} to={"/products"} className="py-2">
          Products
        </Link>
        
        {/* Company Section for Mobile */}
        <div className="w-full">
          <button
            onClick={() => setShowDropdown(!showDropdown)}
            className="flex items-center justify-between w-full py-2"
          >
            <span>Company</span>
            <svg className={`w-4 h-4 transition-transform ${showDropdown ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          {showDropdown && (
            <div className="pl-4 flex flex-col gap-2">
              <Link onClick={() => setOpen(false)} to="/about" className="py-2 text-gray-600 hover:text-indigo-500">
                About
              </Link>
              <Link onClick={() => setOpen(false)} to="/careers" className="py-2 text-gray-600 hover:text-indigo-500">
                Careers
              </Link>
              <Link onClick={() => setOpen(false)} to="/press" className="py-2 text-gray-600 hover:text-indigo-500">
                Press
              </Link>
              <Link onClick={() => setOpen(false)} to="/blog" className="py-2 text-gray-600 hover:text-indigo-500">
                Blog
              </Link>
              <Link onClick={() => setOpen(false)} to="/partners" className="py-2 text-gray-600 hover:text-indigo-500">
                Partners
              </Link>
            </div>
          )}
        </div>

        {user ? (
          <>
            <Link onClick={() => setOpen(false)} to="/my-orders" className="py-2">
              My Orders
            </Link>
            {user?.isSeller && (
              <Link onClick={() => setOpen(false)} to="/seller" className="py-2">
                Seller Dashboard
              </Link>
            )}
            <button
              onClick={() => {
                logout();
                setOpen(false);
              }}
              className="py-2 text-red-600 text-left w-full"
            >
              Logout
            </button>
          </>
        ) : (
          <button
            onClick={() => {
              setOpen(false);
              setShowUserLogin(true);
            }}
            className="cursor-pointer px-8 py-2 bg-indigo-500 hover:bg-indigo-600 transition text-white rounded-full w-full text-center"
          >
            Login
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;

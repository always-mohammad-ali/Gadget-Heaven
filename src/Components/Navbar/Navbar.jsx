
import { FaCartArrowDown } from "react-icons/fa";
import { CiHeart } from "react-icons/ci";
import { NavLink } from "react-router-dom";

const Navbar = () => {
    
  return (
    <div className="pt-1 w-11/12 mx-auto">
      <div className="navbar  text-black shadow-sm  mt-5">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-white text-black rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              <NavLink to='/home'  className={ ({isActive}) => isActive ? 'font-bold text-lg' : "text-lg"}>
                Home
              </NavLink>
              <NavLink to='/statistics' className={ ({isActive}) => isActive ? 'font-bold text-lg' : "text-lg"}>
                Statistics
              </NavLink>
              <NavLink to='/dashboard' className={ ({isActive}) => isActive ? 'font-bold text-lg' : "text-lg"}>
                Dashboard
              </NavLink>
            </ul>
          </div>
          <a className="btn btn-ghost text-xl">Gadget Heaven</a>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1 gap-8">
            <NavLink to='/'  className={ ({isActive}) => isActive ? 'font-bold text-lg' : "text-lg"}>
                Home
              </NavLink>
              <NavLink to='/statistics' className={ ({isActive}) => isActive ? 'font-bold text-lg' : "text-lg"}>
                Statistics
              </NavLink>
              <NavLink to='/dashboard' className={ ({isActive}) => isActive ? 'font-bold text-lg' : "text-lg"}>
                Dashboard
              </NavLink>
          </ul>
        </div>
        <div className="navbar-end">
          <a className="btn mr-3">
            {" "}
            <FaCartArrowDown />{" "}
          </a>
          <a className="btn">
            {" "}
            <CiHeart />{" "}
          </a>

        </div>
      </div>
    </div>
  );
};

export default Navbar;

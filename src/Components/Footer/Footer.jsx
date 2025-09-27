import React from "react";

const Footer = () => {
  return (
    <div className="w-11/12 mx-auto">
        <div className=" mx-auto text-center text-black ">
            <h1 className="text-5xl font-semibold">Gadget Heaven</h1>
            <p className="text-lg text-gray-500 my-6 font-semibold">Leading the way in cutting-edge technology and innovation.</p>
        </div>

        <hr className="w-11/12 mx-auto border-1 border-black" />

      <footer className="footer sm:footer-horizontal bg-white text-black p-10 w-5/6 mx-auto">
        <aside>
          
          <img src="../../../public/GH LOGO.png" alt="" className="w-1/2 " />
          <p>
            Gadget Heaven LTD.
            <br />
            Providing reliable tech since 1992
          </p>
        </aside>
        <nav>
          <h6 className="footer-title font-bold text-lg">Services</h6>
          <a className="link link-hover">Branding</a>
          <a className="link link-hover">Design</a>
          <a className="link link-hover">Marketing</a>
          <a className="link link-hover">Advertisement</a>
        </nav>
        <nav>
          <h6 className="footer-title font-bold text-lg">Company</h6>
          <a className="link link-hover">About us</a>
          <a className="link link-hover">Contact</a>
          <a className="link link-hover">Jobs</a>
          <a className="link link-hover">Press kit</a>
        </nav>
        <nav>
          <h6 className="footer-title font-bold text-lg">Legal</h6>
          <a className="link link-hover">Terms of use</a>
          <a className="link link-hover">Privacy policy</a>
          <a className="link link-hover">Cookie policy</a>
        </nav>
      </footer>
    </div>
  );
};

export default Footer;

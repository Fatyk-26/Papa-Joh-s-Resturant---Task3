import React from "react";

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm fixed-top">
      <div className="container">
        <a className="navbar-brand d-block text-center" href="/">
          <img src="images/PJ-logo.png" alt="Logo" style={{ height: "50px" }} />
        </a>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarMenu">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse justify-content-between" id="navbarMenu">
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <a className="nav-link text-dark fw-bold" style={{ fontSize: "20px" }} href="/">Home</a>
            </li>
            <li className="nav-item">
              <a className="nav-link text-dark fw-bold" style={{ fontSize: "20px" }} href="/menu">Menu</a>
            </li>
            <li className="nav-item">
              <a className="nav-link text-dark fw-bold" style={{ fontSize: "20px" }} href="/contact">Contact</a>
            </li>
            <li className="nav-item">
              <a className="nav-link text-dark fw-bold" style={{ fontSize: "20px" }} href="/about">About Us</a>
            </li>
          </ul>
          <button
            className="btn btn-success rounded-pill px-4"
            onClick={() => window.location.href="/menu"}
          >
            START MY ORDER
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
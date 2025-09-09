import React from "react";

const Footer = () => {
  return (
    <footer className="bg-light text-dark pt-5">
      <div className="container">
        <div className="row mb-4">
          <div className="col-md-6">
            <h5><b>Subscribe to Our Newsletter</b></h5>
            <p>Subscribe to get 5% off on all orders and stay updated with our latest offers.</p>
            <form className="d-flex">
              <input type="email" className="form-control me-2" placeholder="Enter your email" />
              <button type="submit" className="btn btn-success">Subscribe</button>
            </form>
          </div>
          <div className="col-md-6 d-flex align-items-center justify-content-md-end mt-3 mt-md-0">
            <a href="https://www.facebook.com/PapaJohns/" target="_blank" className="me-3 fs-4 text-primary"><i className="fab fa-facebook bac"></i></a>
            <a href="https://www.instagram.com/papajohns/" target="_blank" className="me-3 fs-4" style={{ color:"rgb(219, 168, 232)" }}><i className="fab fa-instagram"></i></a>
            <a href="https://twitter.com/PapaJohns" target="_blank" className="fs-4" style={{ color:"rgb(74, 209, 230)" }}><i className="fab fa-twitter"></i></a>
          </div>
        </div>
        <hr />
        <div className="row">
          <div className="col-md-3 mb-3">
            <h6><b>Menu</b></h6>
            <ul className="list-unstyled">
              <li><a href="/menu#pizza-section" className="text-dark text-decoration-none">Pizza</a></li>
              <li><a href="/menu#sides-section" className="text-dark text-decoration-none">Sides</a></li>
              <li><a href="/menu#desserts-section" className="text-dark text-decoration-none">Desserts</a></li>
              <li><a href="/menu#drinks-section" className="text-dark text-decoration-none">Drinks</a></li>
            </ul>
          </div>
          <div className="col-md-3 mb-3">
            <h6><b>About Us</b></h6>
            <ul className="list-unstyled">
              <li><a href="/about" className="text-dark text-decoration-none">Our Story</a></li>
              <li><a href="/contact" className="text-dark text-decoration-none">Contact</a></li>
              <li><a href="/faq" className="text-dark text-decoration-none">FAQ</a></li>
            </ul>
          </div>
          <div className="col-md-3 mb-3">
            <h6><b>Order & Delivery</b></h6>
            <ul className="list-unstyled">
              <li><a href="/#order" className="text-dark text-decoration-none">Order Online</a></li>
              <li><a href="/#locations" className="text-dark text-decoration-none">Find a Store</a></li>
              <li><a href="/#rewards" className="text-dark text-decoration-none">Papa Rewards</a></li>
            </ul>
          </div>
          <div className="col-md-3 mb-3 text-center text-md-start">
            <img src="images/PJ-logo.png" alt="Papa John's Logo" className="img-fluid mb-2" style={{ maxWidth:"150px" }}/>
            <p className="small">© 2025 Papa John's. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
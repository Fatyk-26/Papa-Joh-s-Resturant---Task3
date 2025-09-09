import React from "react";
import "../css/style.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";

const menuData = {
  pizza: [
    { title: "Spicy Chicken Ranch", desc: "Our spicy chicken ranch has a herbal hit and a jalapeño punch.", price: "22 SAR", img: "/images/pz1.jpg" },
    { title: "Margherita", desc: "Classic pizza with dough, tomato sauce, and mozzarella cheese.", price: "20 SAR", img: "/images/pz2.jpg" },
    { title: "Pepperoni", desc: "Loaded with little slices of meaty heaven and mozzarella cheese.", price: "24 SAR", img: "/images/pz3.jpg" },
    { title: "Super Papa's", desc: "Three meats with fresh vegetables and olives.", price: "26 SAR", img: "/images/pz4.jpg" },
    { title: "Chicken BBQ", desc: "Sweet, tangy heaven in a bottle. Drizzle on chicken and veggies.", price: "27 SAR", img: "/images/pz5.jpg" },
    { title: "Hawaiian", desc: "Sweet, juicy pineapple and smoked turkey.", price: "24 SAR", img: "/images/pz6.jpg" },
    { title: "All the Meats", desc: "High-quality meats including pepperoni, Italian beef, smoked turkey.", price: "28 SAR", img: "/images/pz7.jpg" },
    { title: "Chicken Super Papa", desc: "A supreme feast of chicken, sausage, veggies and black olives.", price: "24 SAR", img: "/images/pz8.jpg" },
    { title: "Little Italy", desc: "Herbs, black olives, pepperoni and Italian beef.", price: "23 SAR", img: "/images/pz9.jpg" },
    { title: "Hot & Spicy", desc: "Mexican Jalapeño peppers with quality ground beef.", price: "28 SAR", img: "/images/pz10.jpg" },
    { title: "Garden Special", desc: "All your favourite veggies with tomatoes, mushrooms, olives, peppers, onions.", price: "20 SAR", img: "/images/pz11.jpg" },
    { title: "Chicken Florentine", desc: "Grilled chicken with creamy spinach alfredo sauce.", price: "23 SAR", img: "/images/pz12.jpg" },
  ],
  sides: [
    { title: "Chicken Wings", desc: "Oven-baked, Italian seasoned wings cooked with love.", price: "18 SAR", img: "/images/si1.jpg" },
    { title: "Garlic Parmesan Breadsticks", desc: "Oven-baked dough with garlic sauce and parmesan seasoning.", price: "15 SAR", img: "/images/si2.jpg" },
    { title: "Chickenstrips", desc: "Tender strips of breaded chicken breast filet, baked golden brown.", price: "16 SAR", img: "/images/si3.jpg" },
    { title: "Chicken Poppers", desc: "All-white chicken breast lightly breaded and oven-baked to perfection.", price: "24 SAR", img: "/images/si4.jpg" },
    { title: "Potato Wedges", desc: "Oven-baked to golden, crispy deliciousness.", price: "13 SAR", img: "/images/si5.jpg" },
    { title: "Cheesesticks", desc: "Cheesy, gooey goodness made from fresh, oven-baked dough.", price: "24 SAR", img: "/images/si6.jpg" },
    { title: "Pepperoni Rolls", desc: "Bite-sized rolls with pepperoni, ranch sauce and mozzarella.", price: "22 SAR", img: "/images/si7.jpg" },
    { title: "Mix Box", desc: "4 chicken wings, 6 chicken poppers, 1 portion potato wedges, 4 Jalapeno Poppers.", price: "26 SAR", img: "/images/si8.jpg" },
  ],
  desserts: [
    { title: "Chocolate Scrolls", desc: "Freshly-baked cocoa-covered dough scrolls.", price: "10 SAR", img: "/images/ds1.jpg" },
    { title: "Strawberry Cheesecake", desc: "Creamy cheesecake with fresh strawberries and sauce.", price: "13 SAR", img: "/images/ds2.jpg" },
    { title: "Chocolate Cookies", desc: "Golden crust with soft, gooey center.", price: "10 SAR", img: "/images/ds3.png" },
    { title: "Red Berry Brownies", desc: "Fudgy chocolate brownies with walnuts.", price: "14 SAR", img: "/images/ds4.jpg" },
  ],
  drinks: [
    { title: "Aquafina 500 ML", desc: "Pure, refreshing water.", price: "4 SAR", img: "/images/dr1.png" },
    { title: "Mountain Dew, 330ML", desc: "Citrus-flavored soft drink.", price: "5 SAR", img: "/images/dr2.jpeg" },
    { title: "Pepsi, 330ML Can", desc: "Deliciously fizzy with smooth citrus.", price: "5 SAR", img: "/images/dr3.jpg" },
    { title: "7 Up, 330ML", desc: "Original lemon-lime soft drink.", price: "5 SAR", img: "/images/dr4.webp" },
  ],
};

const Menu = () => {
  const renderItems = (items) =>
    items.map((item, index) => (
      <div className="col-md-3 menu-item" key={index}>
        <div className="card h-100 shadow-sm position-relative">
          <img src={item.img} className="card-img-top" alt={item.title} />
          <div className="card-body">
            <h5 className="card-title"><b>{item.title}</b></h5>
            <p className="card-text">{item.desc}</p>
            <p className="text-success"><b>{item.price}</b></p>
            <button className="btn btn-success w-100 mt-2">Add to Cart</button>
          </div>
        </div>
      </div>
    ));

  return (
    <div>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm fixed-top">
        <div className="container">
          <a className="navbar-brand d-block text-center" href="/">
            <img src="/images/PJ-logo.png" alt="Logo" style={{ height: "50px" }} />
          </a>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarMenu">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse justify-content-between" id="navbarMenu">
            <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
              <li className="nav-item"><a className="nav-link text-dark fw-bold" style={{ fontSize: "20px" }} href="/">Home</a></li>
              <li className="nav-item"><a className="nav-link text-dark fw-bold" style={{ fontSize: "20px" }} href="/menu">Menu</a></li>
              <li className="nav-item"><a className="nav-link text-dark fw-bold" style={{ fontSize: "20px" }} href="/contact">Contact</a></li>
              <li className="nav-item"><a className="nav-link text-dark fw-bold" style={{ fontSize: "20px" }} href="/about">About Us</a></li>
            </ul>
            <button className="btn btn-success rounded-pill px-4" onClick={() => window.location.href="/menu"}>START MY ORDER</button>
          </div>
        </div>
      </nav>

      <section className="container py-5">
        <h2 className="text-center text-success mb-3"><b>Our Menu</b></h2>

        {/* Pizza Section */}
        <section id="pizza-section" className="menu-section">
          <h3 className="section-title text-danger"><b>🍕 Pizza</b></h3>
          <div className="row g-4">{renderItems(menuData.pizza)}</div>
        </section>

        {/* Sides Section */}
        <section id="sides-section" className="menu-section">
          <h3 className="section-title text-warning mb-3"><b>🍟 Sides</b></h3>
          <div className="row g-3">{renderItems(menuData.sides)}</div>
        </section>

        {/* Desserts Section */}
        <section id="desserts-section" className="menu-section">
          <h3 className="section-title text-primary mb-3"><b>🍰 Desserts</b></h3>
          <div className="row g-3">{renderItems(menuData.desserts)}</div>
        </section>

        {/* Drinks Section */}
        <section id="drinks-section" className="menu-section">
          <h3 className="section-title text-success mb-3"><b>🥤 Drinks</b></h3>
          <div className="row g-3">{renderItems(menuData.drinks)}</div>
        </section>
      </section>

      {/* Footer */}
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
              <a href="https://www.facebook.com/PapaJohns/" target="_blank" className="me-3 fs-4 text-primary"><i className="fab fa-facebook"></i></a>
              <a href="https://www.instagram.com/papajohns/" target="_blank" className="me-3 fs-4" style={{ color:"rgb(219, 168, 232)" }}><i className="fab fa-instagram"></i></a>
              <a href="https://twitter.com/PapaJohns" target="_blank" className="fs-4" style={{ color:"rgb(74, 209, 230)" }}><i className="fab fa-twitter"></i></a>
            </div>
          </div>
          <hr />
          <div className="row">
            <div className="col-md-3 mb-3">
              <h6><b>Menu</b></h6>
              <ul className="list-unstyled">
                <li><a href="#pizza-section" className="text-dark text-decoration-none">Pizza</a></li>
                <li><a href="#sides-section" className="text-dark text-decoration-none">Sides</a></li>
                <li><a href="#desserts-section" className="text-dark text-decoration-none">Desserts</a></li>
                <li><a href="#drinks-section" className="text-dark text-decoration-none">Drinks</a></li>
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
                <li><a href="/" className="text-dark text-decoration-none">Order Online</a></li>
                <li><a href="/" className="text-dark text-decoration-none">Find a Store</a></li>
                <li><a href="/" className="text-dark text-decoration-none">Papa Rewards</a></li>
              </ul>
            </div>
            <div className="col-md-3 mb-3 text-center text-md-start">
              <img src="/images/PJ-logo.png" alt="Papa John's Logo" className="img-fluid mb-2" style={{ maxWidth:"150px" }}/>
              <p className="small">© 2025 Papa John's. All rights reserved.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Menu;
import React from "react";
import "../css/style.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import "@fortawesome/fontawesome-free/css/all.min.css";
import { Link } from "react-router-dom";

const Home = () => {
return (
<>
<Navbar />
{/* Slider Section */}
<div className="slider">
<div className="slides">
<div className="slide img-fluid">
<img src="images/im1.jpg" alt="" /></div>
<div className="slide img-fluid">
<img src="images/im2.png" alt="" />
<div className="caption">
<p><b> We'll keep you safe<br /> with contact <br /> free delivery</b></p>
<button>FIND OUT HOW WE'RE KEEPING YOU SAFE</button> </div></div>
<div className="slide img-fluid">
<img src="images/im3.png" alt="" />
<div className="caption">
<p><b>better ingredients.<br />better pizza.</b></p>
<button>READ ALL ABOUT THE PAPA JOHNS STORY</button></div></div>
<div className="slide img-fluid">
<img src="images/im4.png" alt="" />
<div className="caption">
<p><b>hello, we're<br />papa johns</b></p>
<button>ORDER NOW</button></div></div>
<div className="slide img-fluid">
<img src="images/im1.jpg" alt="" /></div></div></div>

{/* Featured Offers Section */}
<section className="offers py-5">
<div className="container text-center">
<h2 className="mb-4">
<b>Featured Offers</b>
</h2>
<div className="row g-1">
{[
{img: "images/pc1.webp",title: "Buy 1 Get 1 Free",text: "Order any large pizza and get another one free.",},
{img: "images/pc2.jpg",title: "Family Pizza Meal",text: "2 Medium Pizza + Mix Platter.",},
{img: "images/pc3.jpg",title: "Special Combo",text: "Small Pepperoni + Cheddar Cheese roll + Fries",},
{img: "images/pc4.jpg",title: "PAPA Lunch",text: "Papadia of choice + Pepsi 0,26l + Fries",},
{img: "images/pc5.jpg",title: "PAPA Trio",text: "Small Pepperoni + Small Ham& mushroom + Small Cheddar cheese",},
{img: "images/pc4.jpg",title: "PAPA Trio BIG",text: "Large Pepperoni & 3 cheese + Large Little Italy + Large Cheddar Chicken",},
{img: "images/p7.jpg",title: "Pizza & Papadia",text: "Small Pizza Double Cheeseburger + Papadia Chicken Ranch * 1 + Pepsi 0,5l * 2",},
{img: "images/pc8.png",title: "Sweet Couple",text: "Chocolate scrolls x 1 + Any Coffee of choice x 1",},
].map((offer, index) => (
<div
className={'col-md-3 ${index > 3 ? "mt-5" : ""}'}
key={index} >
<div className="card h-100 shadow-sm offer-card">
<img src={offer.img} className="card-img-top" alt={offer.title} height="250px" />
<div className="card-body">
<h5 className="card-title text-danger">{offer.title}</h5>
<p className="card-text">{offer.text}</p> </div>
<div className="card-footer bg-white">
<Link to="/offers" className="btn btn-success w-100 rounded-pill text-white"> Order Now </Link> </div></div></div>
))} </div></div></section>

{/* Categories Section */}
<section className="categories py-5">
<div className="container text-center">
<h2 className="mb-4">
<b>Categories</b> </h2>
<div className="row g-4">
{[
{ img: "images/piz.png", name: "Pizza", link: "menu.html?category=pizza" },
{ img: "images/s42.png", name: "Sides", link: "menu.html?category=sides" },
{ img: "images/s43.jpg", name: "Desserts", link: "menu.html?category=desserts" },
{ img: "images/s44.webp", name: "Drinks", link: "menu.html?category=drinks" },
].map((cat, index) => (
<div className="col-md-3" key={index}>
<a href={cat.link} className="text-decoration-none">
<div className="card h-100 shadow-sm">
<img src={cat.img} className="card-img-top" alt={cat.name} height="300px" />
<div className="card-body">
  <button className="btn btn-success w-100">
    <b>{cat.name}</b></button></div></div></a> </div>
))}
</div></div></section>

{/* App Promo Section */}
<section
className="container-fluid text-white d-flex align-items-center"
style={{ height: "100vh", backgroundColor: "rgb(45, 42, 42)" }} >
<div className="row w-100 align-items-center">
<div className="col-md-6 text-center">
<img
src="https://papajohns.sa/images/phones.png"
alt="App Preview"
style={{ height: "500px", width: "150%", marginLeft: "-280px" }} /> </div>
<div className="col-md-6 text-center text-md-start">
<h2 className="mb-4" style={{ color: "#c6e182" }}>
<b>Download Our App</b></h2>
<p className="mb-4">
Order faster, track your delivery, and earn rewards with our mobile app.
<br /> Available now on iOS and Android.</p>
<div className="d-flex gap-3 justify-content-center justify-content-md-start">
<a href="https://apps.apple.com/dz/app/papa-johns-ksa/id1575148917?l=ar" target="_blank" rel="noreferrer">
<img
src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
alt="Download on the App Store"
style={{ height: "55px" }} /></a>
<a href="https://play.google.com/store/apps/details?id=com.papajohns.android&hl=en" target="_blank" rel="noreferrer">
<img
src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
alt="Get it on Google Play"
style={{ height: "55px" }}
/> </a></div></div></div></section>

{/* Info Section */}
<section className="container py-5">
<h2 className="text-center mb-4"><b>Why Choose Papa John's?</b></h2>
<div className="row text-center g-4">
{[
{
title: "Call Us, Visit Us or Order Online",
text: "Can’t wait to experience a Papa John’s restaurant? Visit us and order for dine in. Want to eat at home? No problem. Make an order in our Mobile App.",
},
{
title: "Ask For Contact-Free Delivery",
text: "We can deliver your pizza with zero contact. Pre-pay online and we’ll leave your order at the door and move back so you can collect it.",
},
{
title: "Over 5,395 Stores Worldwide",
text: "Yes, we’re global! Our American-style pizza is enjoyed by customers in Africa, Europe, Asia, North and South America.",
},
].map((info, idx) => (
<div className="col-md-4" key={idx}>
<div className="p-4 border rounded h-100">
<h5 className="text-success mb-3"><b>{info.title}</b></h5>
<p>{info.text}</p> </div> </div>
))}
</div></section>

<Footer />
</>
);
};

export default Home;
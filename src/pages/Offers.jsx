import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Offers = () => {
return (
<>
<Navbar />

{/* Featured Offers Section */}
<section className="offers py-5">
<div className="container text-center">
<h2 className="mb-4"><b>Featured Offers</b></h2>
<div className="row g-1">
{/* Card 1 */}
<div className="col-md-3">
<div className="card h-100 shadow-sm offer-card">
<img src="images/pc1.webp" className="card-img-top" alt="Buy 1 Get 1 Free" height="280px" />
<div className="card-body">
<h5 className="card-title text-danger">Buy 1 Get 1 Free</h5>
<p className="card-text">Order any large pizza and get another one free.</p>
</div>
<div className="card-footer bg-white">
<Link to="/menu" className="btn btn-success w-100 rounded-pill">Order Now</Link>
</div>
</div>
</div>

{/* Card 2 */}
<div className="col-md-3">
<div className="card h-100 shadow-sm offer-card">
<img src="images/pc2.jpg" className="card-img-top" alt="Family Meal" height="250px" />
<div className="card-body">
<h5 className="card-title text-danger">Family Pizza Meal</h5>
<p className="card-text">2 Medium Pizza + Mix Platter.</p>
</div>
<div className="card-footer bg-white">
<Link to="/menu" className="btn btn-success w-100 rounded-pill">Order Now</Link>
</div>
</div>
</div>

{/* Card 3 */}
<div className="col-md-3">
<div className="card h-100 shadow-sm offer-card">
<img src="images/pc3.jpg" className="card-img-top" alt="Special Combo" height="260px" />
<div className="card-body">
<h5 className="card-title text-danger">Special Combo</h5>
<p className="card-text">Small Pepperoni + Cheddar Cheese roll + Fries</p></div>
<div className="card-footer bg-white">
<Link to="/menu" className="btn btn-success w-100 rounded-pill">Order Now</Link></div></div></div>

{/* Card 4 */}
<div className="col-md-3">
<div className="card h-100 shadow-sm offer-card">
<img src="images/pc4.jpg" className="card-img-top" alt="PAPA Lunch" height="250px" />
<div className="card-body">
<h5 className="card-title text-danger">PAPA Lunch</h5>
<p className="card-text">Papadia of choice + Pepsi 0,26l + Fries</p>
</div>
<div className="card-footer bg-white">
<Link to="/menu" className="btn btn-success w-100 rounded-pill">Order Now</Link></div></div></div>

{/* Card 5 */}
<div className="col-md-3 mt-5">
<div className="card h-100 shadow-sm offer-card">
<img src="images/pc5.jpg" className="card-img-top" alt="PAPA Trio" height="250px" />
<div className="card-body">
<h5 className="card-title text-danger">PAPA Trio</h5>
<p className="card-text">Small Pepperoni + Small Ham & Mushroom + Small Cheddar Cheese</p></div>
<div className="card-footer bg-white">
<Link to="/menu" className="btn btn-success w-100 rounded-pill">Order Now</Link></div></div></div>

{/* Card 6 */}
<div className="col-md-3 mt-5">
<div className="card h-100 shadow-sm offer-card">
<img src="images/pc4.jpg" className="card-img-top" alt="PAPA Trio BIG" height="250px" />
<div className="card-body">
<h5 className="card-title text-danger">PAPA Trio BIG</h5>
<p className="card-text">Large Pepperoni & 3 cheese + Large Little Italy + Large Cheddar Chicken</p> </div>
<div className="card-footer bg-white">
<Link to="/menu" className="btn btn-success w-100 rounded-pill">Order Now</Link>
</div></div></div>

{/* Card 7 */}
<div className="col-md-3 mt-5">
<div className="card h-100 shadow-sm offer-card">
<img src="images/p7.jpg" className="card-img-top" alt="Pizza & Papadia" height="250px" />
<div className="card-body">
<h5 className="card-title text-danger">Pizza & Papadia</h5>
<p className="card-text">Small Pizza Double Cheeseburger + Papadia Chicken Ranch + Pepsi 0,5l</p>
</div>
<div className="card-footer bg-white">
<Link to="/menu" className="btn btn-success w-100 rounded-pill">Order Now</Link></div></div></div>

{/* Card 8 */}
<div className="col-md-3 mt-5">
<div className="card h-100 shadow-sm offer-card">
<img src="images/pc8.png" className="card-img-top" alt="Sweet Couple" height="250px" />
<div className="card-body">
<h5 className="card-title text-danger">Sweet Couple</h5>
<p className="card-text">Chocolate scrolls x 1 + Any Coffee of choice x 1</p> </div>
<div className="card-footer bg-white">
<Link to="/menu" className="btn btn-success w-100 rounded-pill">Order Now</Link>
</div> </div></div>
</div></div></section>

<Footer />
</>
);
};

export default Offers;
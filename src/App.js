import React, { useState } from "react";
import "./App.css";

function App() {
  const [show, setShow] = useState(false);
  const [product, setProduct] = useState({});

  const item = {
    name: "KL Hoodie",
    price: "₹799",
    short: "Comfy unisex hoodie",
    long: "This KL University hoodie is made of soft cotton and perfect for all seasons.",
    img: "https://via.placeholder.com/200x150.png?text=Hoodie"
  };

  return (
    <div className="App">
      <h2>KL University Store</h2>
      <div className="card" onClick={() => { setProduct(item); setShow(true); }}>
        <h3>{item.name}</h3>
        <p>{item.price}</p>
        <p>{item.short}</p>
      </div>

      {show && (
        <div className="popup">
          <div className="popup-box">
            <button onClick={() => setShow(false)}>X</button>
            <img src={product.img} alt="" />
            <h3>{product.name}</h3>
            <p>{product.price}</p>
            <p>{product.long}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;

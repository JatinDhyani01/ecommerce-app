import { useState } from "react";

function App() {
  const products = [
    { id: 1, name: "Shoes", price: 2000 },
    { id: 2, name: "T-Shirt", price: 800 },
    { id: 3, name: "Watch", price: 3000 },
  ];

  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (index) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>My Store</h1>

      <h2>Products</h2>
      {products.map((p) => (
        <div
          key={p.id}
          style={{
            border: "1px solid #ccc",
            padding: "10px",
            marginBottom: "10px",
            borderRadius: "8px",
          }}
        >
          <p>
            <b>{p.name}</b> - ₹{p.price}
          </p>
          <button onClick={() => addToCart(p)}>Add to Cart</button>
        </div>
      ))}

      <div
        style={{
          marginTop: "20px",
          padding: "10px",
          border: "1px solid black",
          borderRadius: "8px",
        }}
      >
        <h2>Cart</h2>

        {cart.length === 0 ? (
          <p>No items</p>
        ) : (
          <>
            {cart.map((item, index) => (
              <div key={index} style={{ marginBottom: "5px" }}>
                <span>
                  {item.name} - ₹{item.price}
                </span>
                <button
                  style={{ marginLeft: "10px" }}
                  onClick={() => removeFromCart(index)}
                >
                  Remove
                </button>
              </div>
            ))}

            <h3>
              Total: ₹
              {cart.reduce((sum, item) => sum + item.price, 0)}
            </h3>
          </>
        )}
      </div>
    </div>
  );
}

export default App;
import React, { useState } from "react";
import Footer from "../Footer";

function Food() {
  const [orders, setOrders] = useState({});

  const increaseQty = (name, price) => {
    setOrders((prev) => ({
      ...prev,
      [name]: {
        price,
        quantity: prev[name] ? prev[name].quantity + 1 : 1,
      },
    }));
  };

  const decreaseQty = (name) => {
    setOrders((prev) => {
      if (!prev[name]) return prev;

      if (prev[name].quantity <= 1) {
        const updated = { ...prev };
        delete updated[name];
        return updated;
      }

      return {
        ...prev,
        [name]: {
          ...prev[name],
          quantity: prev[name].quantity - 1,
        },
      };
    });
  };

  const getQty = (name) => orders[name]?.quantity || 0;

  return (
    <section className="food-page">
      {/* HERO */}
      <div className="food-hero">
        <h1>Delicious Dining Experience</h1>
        <p>
          Fresh, flavorful, and made with love — enjoy every bite at our guest
          house restaurant.
        </p>
      </div>

      {/* ABOUT SECTION */}
      <div className="food-about">
        <h2>About Our Food Service</h2>
        <p>
          Our kitchen offers a wide variety of cuisines — from traditional
          Indian dishes to authentic Chinese flavors. Every meal is prepared by
          professional chefs using the freshest ingredients. Choose{" "}
          <strong>self-service</strong> or enjoy
          <strong> free room delivery</strong>.
        </p>
        <img
          src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092"
          alt="Dining Area"
        />
      </div>

      {/* MENU SECTION */}
      <div className="menu-section">
        <h2>Our Signature Menu</h2>
        <p className="menu-intro">Tap + to add items to your order.</p>

        <div className="menu-grid">
          {/* VEGETARIAN SECTION */}
          <div className="menu-block">
            <h3>🥗 Vegetarian Delights</h3>

            {/* Paneer Butter Masala */}
            <MenuItem
              name="Paneer Butter Masala"
              price={250}
              img="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQRQMKHs5qBBmBwVN6e7UTPlt3PpK2c6T8XA&s"
              desc="Rich and creamy curry with soft paneer cubes."
              getQty={getQty}
              increaseQty={increaseQty}
              decreaseQty={decreaseQty}
            />

            {/* Dal Tadka */}
            <MenuItem
              name="Dal Tadka"
              price={180}
              img="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4kLMn_YJz4DEPNat_gUTF_QWOxqKiIRWMQw&s"
              desc="Classic yellow lentils with spicy tadka."
              getQty={getQty}
              increaseQty={increaseQty}
              decreaseQty={decreaseQty}
            />

            {/* Veg Biryani */}
            <MenuItem
              name="Veg Biryani"
              price={220}
              img="https://www.madhuseverydayindian.com/wp-content/uploads/2022/11/easy-vegetable-biryani.jpg"
              desc="Fragrant rice with garden-fresh vegetables."
              getQty={getQty}
              increaseQty={increaseQty}
              decreaseQty={decreaseQty}
            />
          </div>

          {/* NON-VEG SECTION */}
          <div className="menu-block">
            <h3>🍗 Non-Veg Specials</h3>

            <MenuItem
              name="Butter Chicken"
              price={320}
              img="https://images.unsplash.com/photo-1562967914-608f82629710"
              desc="Juicy chicken cooked in creamy tomato gravy."
              getQty={getQty}
              increaseQty={increaseQty}
              decreaseQty={decreaseQty}
            />

            <MenuItem
              name="Mutton Biryani"
              price={350}
              img="https://png.pngtree.com/thumb_back/fh260/background/20240328/pngtree-mutton-biryani-meal-in-a-plate-on-table-image_15645442.jpg"
              desc="Slow-cooked rice layered with tender mutton."
              getQty={getQty}
              increaseQty={increaseQty}
              decreaseQty={decreaseQty}
            />

            <MenuItem
              name="Fish Curry"
              price={280}
              img="https://vaya.in/recipes/wp-content/uploads/2018/04/Kerala-Fish-Curry.jpg"
              desc="Fresh fish simmered in spicy coconut gravy."
              getQty={getQty}
              increaseQty={increaseQty}
              decreaseQty={decreaseQty}
            />
          </div>

          {/* CHINESE SECTION */}
          <div className="menu-block">
            <h3>🍜 Chinese Specials</h3>

            <MenuItem
              name="Veg Hakka Noodles"
              price={200}
              img="https://shwetainthekitchen.com/wp-content/uploads/2020/07/IMG_0100.jpg"
              desc="Stir-fried noodles with fresh veggies."
              getQty={getQty}
              increaseQty={increaseQty}
              decreaseQty={decreaseQty}
            />

            <MenuItem
              name="Veg Manchurian"
              price={210}
              img="https://storage.googleapis.com/cscom-2019.appspot.com/uploads/2018/08/Cabbage-Manchurian.jpg"
              desc="Spicy gravy with veggie balls."
              getQty={getQty}
              increaseQty={increaseQty}
              decreaseQty={decreaseQty}
            />

            <MenuItem
              name="Chicken Fried Rice"
              price={250}
              img="https://www.sharmispassions.com/wp-content/uploads/2018/03/chicken-fried-rice7-500x500.jpg"
              desc="Rice tossed with soy & chicken."
              getQty={getQty}
              increaseQty={increaseQty}
              decreaseQty={decreaseQty}
            />
          </div>
        </div>

        {/* ✅ Generate Bill Button (Only Visible If Items Added) */}
        {Object.keys(orders).length > 0 && (
          <div style={{ textAlign: "center", marginTop: "30px" }}>
            <button
              onClick={() =>
                (window.location.href = `/generate-bill?data=${encodeURIComponent(
                  JSON.stringify(orders)
                )}`)
              }
              style={{
                backgroundColor: "#28a745",
                color: "white",
                padding: "12px 24px",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
                fontSize: "18px",
              }}
            >
              Generate Bill
            </button>
          </div>
        )}
      </div>

      {/* REVIEWS */}
      <div className="food-reviews">
        <h2>Customer Reviews</h2>
        <div className="review-container">
          <div className="review">
            <p>
              “Amazing food quality! Chinese noodles and butter chicken were
              superb.”
            </p>
            <h4>⭐️⭐️⭐️⭐️⭐️ - Ravi Sharma</h4>
          </div>
          <div className="review">
            <p>
              “Loved the Veg Thali. It felt like home food — warm and
              authentic.”
            </p>
            <h4>⭐️⭐️⭐️⭐️ - Priya Mehta</h4>
          </div>
          <div className="review">
            <p>“Best Mutton Biryani I’ve ever tasted. Worth every rupee!”</p>
            <h4>⭐️⭐️⭐️⭐️⭐️ - Karan Singh</h4>
          </div>
        </div>
      </div>

      <Footer />
    </section>
  );
}

export default Food;

/* ✅ Reusable Menu Item Component */
function MenuItem({ name, price, img, desc, getQty, increaseQty, decreaseQty }) {
  return (
    <div className="menu-item">
      <img src={img} alt={name} />
      <div className="menu-info">
        <h4>
          {name} <span>₹{price}</span>
        </h4>
        <p>{desc}</p>
      </div>
      <div className="btn-box">
        {getQty(name) === 0 ? (
          <button className="add-btn" onClick={() => increaseQty(name, price)}>
            Add
          </button>
        ) : (
          <div className="qty-controller">
            <button onClick={() => decreaseQty(name)}>-</button>
            <span>{getQty(name)}</span>
            <button onClick={() => increaseQty(name, price)}>+</button>
          </div>
        )}
      </div>
    </div>
  );
}


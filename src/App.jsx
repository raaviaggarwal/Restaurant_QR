import "./App.css";
import { useState, useContext } from "react";
import { MenuContext } from "./Context/MenuContext";

function App() {
  const { menuItems } = useContext(MenuContext);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState("All");

  const filteredItems = menuItems.filter((item) => {
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      item.name.toLowerCase().includes(search) ||
      item.category.toLowerCase().includes(search);

    const matchesCategory =
      selectedCategory === "All"
        ? true
        : item.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const fries = filteredItems.filter(
    (item) => item.category === "Fries"
  );

  const beverages = filteredItems.filter(
    (item) => item.category === "Beverages"
  );

  return (
    <div className="page">
      <div className="menu-container">
        <div className="menu-left">
          <div className="logo-circle"></div>

          <h1 className="restaurant-name">
            Crispy Spuds
          </h1>

          <h2 className="restaurant-type">
            RESTAURANT
          </h2>

          <div className="dots">
            <span></span>
            <span></span>
            <span></span>
          </div>

          <h3 className="menu-title">
            Menu
          </h3>

          <div className="search-container">
            <input
              type="text"
              placeholder="Search dishes..."
              value={searchTerm}
              onChange={(e) =>
                setSearchTerm(e.target.value)
              }
              className="search-input"
            />
          </div>

          <div className="category-buttons">
            <button
              onClick={() =>
                setSelectedCategory("All")
              }
            >
              All
            </button>

            <button
              onClick={() =>
                setSelectedCategory("Fries")
              }
            >
              Fries
            </button>

            <button
              onClick={() =>
                setSelectedCategory("Beverages")
              }
            >
              Beverages
            </button>
          </div>

          {fries.length > 0 && (
            <>
              <h3 className="section-title">
                Fries
              </h3>

              <div className="menu-list">
                {fries.map((item) => (
                  <div
                    className="menu-row"
                    key={item.id}
                  >
                    <span>{item.name}</span>
                    <span>{item.price}</span>
                  </div>
                ))}
              </div>
            </>
          )}

          {beverages.length > 0 && (
            <>
              <h3 className="section-title">
                Beverages
              </h3>

              <div className="menu-list">
                {beverages.map((item) => (
                  <div
                    className="menu-row"
                    key={item.id}
                  >
                    <span>{item.name}</span>
                    <span>{item.price}</span>
                  </div>
                ))}
              </div>
            </>
          )}

          {filteredItems.length === 0 && (
            <h2
              style={{
                textAlign: "center",
                marginTop: "30px",
              }}
            >
              No dishes found 😔
            </h2>
          )}
        </div>

        <div className="menu-right">
          <img
            src="https://images.unsplash.com/photo-1518013431117-eb1465fa5752?w=1000"
            alt="Food"
          />
        </div>
      </div>
    </div>
  );
}

export default App;
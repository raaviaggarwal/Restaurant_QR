import { useState } from "react";
import "./Menu.css";

function Menu() {
  const menuItems = [
    { name: "Classic French Fries", price: "$3.99", category: "Fries" },
    { name: "Loaded Fries", price: "$6.99", category: "Fries" },
    { name: "Sweet Potato Fries", price: "$4.99", category: "Fries" },
    { name: "Curly Fries", price: "$4.99", category: "Fries" },
    { name: "Cheese Fries", price: "$5.99", category: "Fries" },
    { name: "Chili Cheese Fries", price: "$5.99", category: "Fries" },

    { name: "Soft Drinks", price: "$2.99", category: "Beverages" },
    { name: "Iced Tea", price: "$2.99", category: "Beverages" },
    { name: "Milkshakes", price: "$4.99", category: "Beverages" },
    { name: "Fresh Lemonade", price: "$3.99", category: "Beverages" }
  ];

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredItems = menuItems.filter((item) => {
    const matchesSearch = item.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      item.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="menu-page">

      <h1>Crispy Spuds Restaurant 🍟</h1>

      {/* Search Bar */}
      <div className="search-container">

        <input
          type="text"
          placeholder="Search dishes..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />

        {searchTerm && (
          <div className="suggestions">

            {filteredItems.map((item, index) => (
              <div
                key={index}
                className="suggestion-item"
                onClick={() => setSearchTerm(item.name)}
              >
                {item.name}
              </div>
            ))}

          </div>
        )}

      </div>

      {/* Category Buttons */}

      <div className="categories">

        <button
          onClick={() => setSelectedCategory("All")}
        >
          All
        </button>

        <button
          onClick={() => setSelectedCategory("Fries")}
        >
          Fries
        </button>

        <button
          onClick={() => setSelectedCategory("Beverages")}
        >
          Beverages
        </button>

      </div>

      {/* Menu Items */}

      <div className="menu-list">

        {filteredItems.map((item, index) => (

          <div className="menu-item" key={index}>

            <span>{item.name}</span>

            <span>{item.price}</span>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Menu;
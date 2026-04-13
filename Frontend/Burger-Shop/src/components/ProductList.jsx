import React from "react";
import { useState } from "react";
import { useDispatch } from "react-redux";
import axios from "axios";
import { useEffect } from "react";
import ProductCard from "./ProductCard";
import { addToCart } from "../store/slices/cartSlice";

const categories = [
  "ALL",
  "MEAL",
  "VEG",
  "NONVEG",
  "FRIES",
  "DRINK",
  "SIDES",
  "COMBOS",
];

function ProductList() {
  const dispatch = useDispatch();

  const [products, setProducts] = useState([]);
  const [active, setActive] = useState("ALL");

  const fetchProducts = async () => {
    let string = "";
    if (active == "COMBOS") {
      const result = await axios.get(`http://localhost:3000/api/combos`);
      const combos = result.data.data;

      
      const itemRes = await axios.get(`http://localhost:3000/api/item/all`);
      const allItems = itemRes.data.data;

      
      const formatted = combos.map((combo) => {
        const itemNames = combo.items
          .map((id) => {
            const found = allItems.find((i) => i.id == id);
            return found ? found.name : "";
          })
          .filter(Boolean);

        return {
          id: `combo-${combo.id}`,
          name: combo.name,
          price: combo.price,
          category: "COMBO",
          type: "COMBO",
          items: combo.items,
          itemNames, 
        };
      });

      setProducts(formatted);
      return;
    }

    if (active !== "ALL") {
      if (active === "VEG" || active == "NONVEG") {
        string = `?type=${active}`;
      } else {
        string = `?category=${active}`;
      }
    }

    const result = await axios.get(
      `http://localhost:3000/api/item/all${string}`,
    );

    const data = result.data.data;
    setProducts(data);
    console.log(data);
  };

  useEffect(() => {
    fetchProducts();
  }, [active]);

  const handleAddCombo = async (combo) => {
    const result = await axios.get(`http://localhost:3000/api/item/all`);

    const allItems = result.data.data;

    combo.items.forEach((id) => {
      const item = allItems.find((i) => i.id == id);

      if (item) {
        dispatch(
          addToCart({
            productId: item.id,
            name: item.name,
            price: item.price,
            qty: 1,
          }),
        );
      }
    });
  };

  return (
    <div className="p-6 text-white">
      <h1 className=" text-2xl font-bold mb-4"> Explore Menu</h1>
      <div className="flex gap-3 flex-wrap mb-6">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setActive(c)}
            className={`px-4 py-1 rounded-full border 
                        ${active == c ? "bg-yellow-500  text-black" : " border-gray-600 border-2 text-gray-300 cursor-pointer hover:bg-yellow-600"}
                        `}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-4 gap-6">
        {products.map((item) => (
          <ProductCard
            key={item.id}
            item={item}
            onComboClick={handleAddCombo}
          />
        ))}
      </div>
    </div>
  );
}

export default ProductList;

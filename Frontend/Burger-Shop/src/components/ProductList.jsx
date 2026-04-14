import React from "react";
import { useState } from "react";
import { useDispatch } from "react-redux";
import axios from "axios";
import { useEffect } from "react";
import ProductCard from "./ProductCard";
import { addToCart } from "../store/slices/cartSlice";




const categories= [
  "FRIES",
  "MEAL",
  "DRINK",
  "BURGER",
  "SIDES",
]

const types = [
  "ALL",
  "VEG",
  "NONVEG",
  "COMBOS",
];





function ProductList() {
  const dispatch = useDispatch();

  const [products, setProducts] = useState([]);
  const [active, setActive] = useState("ALL");
    const [category, setCategory] = useState("");
    const [searchName,setSearchName] = useState("")


  

  const fetchProducts = async () => {
    let string = "?type=";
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

    // if (active !== "ALL") {
    //   if (active === "VEG" || active == "NONVEG") {
    //     string = `?type=${active}`;
    //   } 

    // }

    if(active !=="ALL"){
        string += `${active}`;
    }

    if(category !==""){
       string += `&category=${category}`
    }

    if(searchName !==""){
       string += `&name=${searchName}`
    }
    console.log("String : " +string);
    

    const result = await axios.get(
      `http://localhost:3000/api/item/all${string}`,
    );


    const data = result.data.data;
    setProducts(data);
    console.log(data);
  };

  const handleChnage = (e)=>{
    setSearchName(e.target.value)
  }

  useEffect(() => {
    fetchProducts();
  }, [active,category,searchName]);


 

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
      <div className="flex justify-between mb-3 ">
          <h1 className=" text-2xl font-bold mb-4 text-yellow-500"> Explore Menu</h1>
          <div >
            <label htmlFor=""  className="mr-2 font-semibold  text-yellow-500 text-2xl">Search Product:  </label>
             <input type="text" name="search" onChange={handleChnage} value={searchName} className="bg-gray-300 h-8 font-bold text-black p-2 rounded"  />
          </div>
         
      </div>
    
    <div className="flex justify-between">

       <div>
           <h1 className=" text-xl font-bold ml-1 mb-4"> Type</h1>
      <div className="flex gap-3 flex-wrap mb-6">
        {types.map((c) => (
          <button
            key={c}
            onClick={() => setActive(c)}
            className={`px-4 py-1 rounded-full border 
                        ${active == c ? "bg-yellow-500  text-black" : "  border-gray-600 border-2 text-gray-300 cursor-pointer hover:bg-yellow-600"}
                        `}
          >
            {c}
          </button>
        ))}
      </div>
       </div>

        <div>
          <h1 className=" text-xl font-bold mb-4"> Categories</h1>
      <div className="flex gap-3 flex-wrap mb-6">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            onDoubleClick={()=>setCategory('')}
            className={`px-4 py-1 rounded-full border 
                        ${category == c ? "bg-orange-400  text-black" : " border-gray-600 border-2 text-gray-300 cursor-pointer hover:bg-yellow-600"}
                        `}
          >
            {c}
          </button>
        ))}
      </div>
        </div>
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

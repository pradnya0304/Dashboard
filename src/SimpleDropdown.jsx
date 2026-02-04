import React, { useState } from "react";

function SimpleDropdown() {

  const categories = ["Fashion", "Electronics", "Grocery"];

  const subCategories = {
    Fashion: ["Clothes", "Jewellery", "Cosmetic"],
    Electronics: ["Mobile", "Laptop", "TV"],
    Grocery: ["Fruits", "Vegetables", "Snacks"]
  };

  const products = {
    Clothes: ["Shirt", "Jeans"],
    Jewellery: ["Ring", "Necklace"],
    Cosmetic: ["Lipstick", "Cream"],

    Mobile: ["iPhone", "Samsung"],
    Laptop: ["Dell", "HP"],
    TV: ["Sony", "LG"],

    Fruits: ["Apple", "Banana"],
    Vegetables: ["Potato", "Tomato"],
    Snacks: ["Chips", "Biscuit"]
  };

  const [category, setCategory] = useState("");
  const [sub, setSub] = useState("");

  return (
    <>

      {/* CATEGORY */}
      <select onChange={(e)=>setCategory(e.target.value)}>
        <option>Select Category</option>

        {categories.map(c=>(
          <option>{c}</option>
        ))}
      </select>

      <br/><br/>

      {/* SUB CATEGORY */}
      <select onChange={(e)=>setSub(e.target.value)}>

        <option>Select Sub</option>

        {category &&
          subCategories[category].map(s=>(
           <option>{s}</option>
          ))
        }

      </select>

      <br/><br/>

      {/* PRODUCTS */}
      <select>

        <option>Select Product</option>

        {sub &&
          products[sub].map(p=>(
            <option>{p}</option>
          ))
        }

      </select>

    </>
  );
}

export default SimpleDropdown

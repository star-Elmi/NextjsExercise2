import React from "react";

const Products = async () => {
  const data = await fetch("https://dummyjson.com/products");
  const result = await data.json();

  return (
    <div>
      <h1>Products Page</h1>

      <ul>
        {result.products.slice(0, 5).map((product: any) => (
          <li key={product.id}>
            {product.title} - ${product.price}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Products;

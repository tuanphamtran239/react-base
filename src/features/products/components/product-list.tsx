import { useProducts } from "../hooks/query";
import ProductCard from "./product-card";

import './style.css'

const ProductList = () => {
  const { data } = useProducts();
  return (
    <div className="product-list">
      {data?.products?.map((product) => {
        return <ProductCard key={product.id} product={product}></ProductCard>;
      })}
    </div>
  );
};

export default ProductList;

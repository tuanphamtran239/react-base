import { useProducts } from "../hooks/query";
import ProductCard from "./product-card";

const ProductList = () => {
  const { data } = useProducts();
  return (
    <div className="grid grid-cols-3 gap-2 m-5">
      {data?.products?.map((product) => {
        return <ProductCard key={product.id} product={product}></ProductCard>;
      })}
    </div>
  );
};

export default ProductList;

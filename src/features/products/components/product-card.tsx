import type { Product } from "../types";

import "./style.css";

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <div className="card">
      <img src={product.images[0]} width={"100%"} height={"auto"} />
      <div className="title">
        <h3>{product.title}</h3>
      </div>
    </div>
  );
};

export default ProductCard;

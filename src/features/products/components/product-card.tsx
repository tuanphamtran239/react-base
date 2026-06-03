import type { Product } from "../types";

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <div className="w-full max-w-[320px] border m-[5px, 1px] cursor-pointer">
      <img src={product.images[0]} width={"100%"} height={"auto"} />
      <div className="title">
        <h3>{product.title}</h3>
      </div>
    </div>
  );
};

export default ProductCard;

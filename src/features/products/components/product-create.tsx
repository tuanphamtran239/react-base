import { useCreateProduct } from "../hooks/mutation";
import ProductCreateForm, { type ProductCreateFromValues } from "./forms/product-create-form";

const ProductCreate = () => {
  const { mutate: createProduct } = useCreateProduct();

  const onSubmitHandler = (value: ProductCreateFromValues) => {
    console.log(value)
    createProduct(value)
  }

  return (
    <div>
      <ProductCreateForm onSubmitHandler={onSubmitHandler} />
    </div>
  );
};

export default ProductCreate;

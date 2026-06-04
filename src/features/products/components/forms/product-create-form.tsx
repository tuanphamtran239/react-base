import { useForm } from "react-hook-form";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from 'antd'

const productSchema = z.object({
    title: z.string().min(2, "Title must be at least 2 characters.")
})

interface ProductCreateFormProps {
    onSubmitHandler: any
}

export interface ProductCreateFromValues {
    title: string
}

const ProductCreateForm = ({ onSubmitHandler }: ProductCreateFormProps) => {
  const { register, handleSubmit, formState: { errors } } = useForm<ProductCreateFromValues>({
    resolver: zodResolver(productSchema),
    defaultValues: { title: "" }
  });

  return (
    <form onSubmit={handleSubmit(onSubmitHandler)}>
      <input placeholder="title" {...register('title')} />
      { errors.title && <div style={{ color: 'red' }}>{errors.title.message}</div> }
      <Button type="primary" >Create Product</Button>
    </form>
  );
};

export default ProductCreateForm;

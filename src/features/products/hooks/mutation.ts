import { useMutation } from "@tanstack/react-query";
import { createProduct } from "../api";

export const useCreateProduct = () => {
    return useMutation({
      mutationFn: createProduct,
    });
  };
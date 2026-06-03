import { useQuery, type UseQueryResult } from "@tanstack/react-query";
import { listProducts } from "../api";
import type { ProductsResponse } from "../types";

export const useProducts = () => {
  return useQuery<ProductsResponse>({
    queryKey: ["products"],
    queryFn: listProducts,
  }) as UseQueryResult<ProductsResponse, Error>;
};

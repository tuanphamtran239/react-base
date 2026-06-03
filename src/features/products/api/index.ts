import { api } from "@/shared/api/axios"
import type { ProductsResponse } from "../types"

export const listProducts = async () => {
    return (await api.get<ProductsResponse>('/products')).data
}

export const createProduct = async (payload: { title: string }) => {
    return (await api.post('/products/add', payload)).data
}
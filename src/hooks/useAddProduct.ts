import { useMutation, useQueryClient } from "@tanstack/react-query"
import { Key } from "../constants/key"
import type { ProductInput, ProductList } from "../types/productType.types"
import { productService } from "../service/productService"

export const useProductAdd=()=>{
    const client=useQueryClient();

    const mutate=useMutation({
        mutationKey:[Key.product.addProduct],
        mutationFn:(data:ProductInput)=>productService.addProduct(data),
        onSuccess:async(newProduct:ProductList)=>{
            client.setQueryData([Key.product.getAll],(oldData:ProductList[]| undefined)=>{
                return [...(oldData??[]),newProduct]
            })
        }
    })
    return mutate;   
}
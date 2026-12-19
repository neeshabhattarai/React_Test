import { useMutation } from "@tanstack/react-query"
import { Key } from "../constants/key"
import type { ProductInput } from "../types/productType.types"
import { productService } from "../service/productService"
import { client } from "../lib/queryClient"

export const useProductAdd=()=>{
    const mutate=useMutation({
        mutationKey:[Key.product.addProduct],
        mutationFn:(data:ProductInput)=>productService.addProduct(data),
        onSuccess:async()=>{
        alert("product added");
         await client.invalidateQueries({queryKey:[Key.product.getAll]});
        }
    })
    return mutate;   
}
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { productService } from "../service/productService"
import { Key } from "../constants/key";

export const useDeleteProduct=()=>{
    const client=useQueryClient();

    const mutate=useMutation({
        mutationKey:[Key.product.deleteProduct],
        mutationFn:(id:string)=>productService.deleteProduct(id),
        onSuccess:()=>{
            client.invalidateQueries({queryKey:[Key.product.getAll]})
        }
    })
    return mutate;
}
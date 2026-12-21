import { useQueryClient } from "@tanstack/react-query"
import { Key } from "../constants/key";
import { productService } from "../service/productService";

export const usePrefetchProduct=()=>{
    const client=useQueryClient();

   return(id:string)=>{
    return client.prefetchQuery({
        queryKey:[Key.product.getById(id)],
        queryFn:({signal})=>productService.getProductById(id,signal)
    })
}
}
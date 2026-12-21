import { keepPreviousData, useQuery } from "@tanstack/react-query"
import { productService } from "../service/productService"
import { Key } from "../constants/key";

export const useProductViewById=(id:string)=>{
    const query=useQuery({
        queryKey:[Key.product.getById(id)],
        queryFn:({signal})=>productService.getProductById(id,signal),
        enabled:Boolean(id),
        staleTime:5*60*1000,
        placeholderData:keepPreviousData
    })
    return query;
}

import { useQuery } from "@tanstack/react-query";
import { productService } from "../service/productService";
import type { ProductList } from "../types/productType.types";

export const useProductList = () => {
  const query = useQuery<ProductList[]>({
    queryKey: ["products"],
    queryFn: productService.getProduct,
  });
  return query;
};

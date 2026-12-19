import { useQuery } from "@tanstack/react-query";
import { productService } from "../service/productService";
import type { ProductList } from "../types/productType.types";
import { Key } from "../constants/key";

export const useProductList = () => {
  const query = useQuery<ProductList[]>({
    queryKey: [Key.product],
    queryFn: productService.getProduct,
  });
  return query;
};

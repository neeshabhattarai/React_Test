import axios from "axios";
import type { ProductList } from "../types/productType.types";

export const productService = {
  getProduct: async (): Promise<ProductList[]> => {
    const response = await axios.get("https://dummyjson.com/products");
    if (response.data == null) {
      throw new Error("Product is null");
    }
    console.log(response.data);
    return response.data.products;
  },
  getProductById:async(id:string):Promise<ProductList>=>{
    const response=await axios.get(`https://dummyjson.com/products/${id}`);
    return response.data;
  }
};

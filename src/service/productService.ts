import type { ProductInput, ProductList } from "../types/productType.types";
import { apiClient } from "../api/baseUrl";

export const productService = {
  getProduct: async (signal?:AbortSignal): Promise<ProductList[]> => {
    const response =await apiClient.get("/products",{signal});
    if (response.data == null) {
      throw new Error("Product is null");
    }
    console.log(response.data);
    return response.data.products;
  },
  getProductById:async(id:string,signal?:AbortSignal):Promise<ProductList>=>{
    const response=await apiClient.get(`/products/${id}`,{signal});
    return response.data;
  },
  addProduct:async(data:ProductInput)=>{
    const response=await apiClient.post("/products/add",data);
    return response.data;
  },
  deleteProduct:async(id:string)=>{
    const response=await apiClient.delete(`/products/delete/${id}`);
    return response.data;
  },
  updateProduct:async(id:string,product:ProductInput)=>{
   const response= await apiClient.patch(`/products/update/${id}`,product);
   return response.data;
  }
};

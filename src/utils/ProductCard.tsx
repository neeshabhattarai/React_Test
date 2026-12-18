import type { ProductList } from "../types/productType.types";

const ProductCard = (product: ProductList) => {
  return (
    <div className=" w-90" key={product.id}>
      <img src={product.images} className="h-80 w-full bg-blue-50 border-solid rounded-t-xl" />
      <div className="bg-amber-50/2 pt-4 flex flex-col gap-2 text-left p-2">
        <h2 className="bold">{product.title}</h2>
        <h2 className="text-gray-400">Price:{product.price}</h2>
      </div> 
    </div>
  );
};
export default ProductCard;

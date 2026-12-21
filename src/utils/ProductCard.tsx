import { useNavigate } from "react-router";
import type { ProductList } from "../types/productType.types";
import { usePrefetchProduct } from "../hooks/usePrefetchProduct";

const ProductCard = ({
  product,
  handleDelete,
}: {
  product: ProductList;
  handleDelete: (id: string) => void;
}) => {
  const handleProduct=usePrefetchProduct();
  const navigate = useNavigate();
  const handlePrefetchProduct = (id: string) => {
    handleProduct(id);
  };
  return (
    <div className=" w-90" key={product.id}>
      <img
        src={product.images}
        className="h-80 w-full bg-blue-50 border-solid rounded-t-xl"
      />
      <div className="bg-gray-200 text-black p-4 flex flex-col gap-2 text-left">
        <h2 className="bold">{product.title}</h2>
        <div className="flex justify-left items-center gap-5">
          <h2 className="text-gray-400">Price:{product.price}</h2>
          <button
            className="py-3 px-5 text-black rounded-2xl hover:bg-gray-200 active:bg-gray-200"
            onClick={() => navigate(`/view/${product.id}`)}
            onMouseEnter={() => handlePrefetchProduct(product.id)}
          >
            view
          </button>
          <button
            className="py-3 px-5 text-red-700 rounded-2xl hover:bg-red-900 active:bg-red-900"
            onClick={() => handleDelete(product.id)}
          >
            delete
          </button>
        </div>
      </div>
    </div>
  );
};
export default ProductCard;

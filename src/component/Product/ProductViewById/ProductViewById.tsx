import { useParams } from 'react-router'
import { useProductViewById } from '../../../hooks/useProductViewById';
import ProductCard from '../../../utils/ProductCard';

export default function ProductViewById() {
    const {id}=useParams();
    const data=useProductViewById(id??'0');
    if(data.data===undefined){
        return <h2>No data found</h2>
    }
  return (
    <div >
        <ProductCard product={data.data}/>
    </div>
  )
}

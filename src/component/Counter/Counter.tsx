import { useCounter } from "../../ context/useCounter";

const Counter=()=>{
    const {count,increment,decrement}=useCounter();

    return <div>
        <p aria-label="count">{count}</p>
        <button onClick={increment} aria-label="increment">increment</button>
        <button onClick={decrement} aria-label="decrement">decrement</button>

    </div>
}
export default Counter;
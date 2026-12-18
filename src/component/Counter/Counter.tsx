import { UseCounter } from "../../utils/CountContextProvider"

const Counter=()=>{
    const {count,increment,decrement}=UseCounter();

    return <div>
        <p aria-label="count">{count}</p>
        <button onClick={increment} aria-label="increment">increment</button>
        <button onClick={decrement} aria-label="decrement">decrement</button>

    </div>
}
export default Counter;
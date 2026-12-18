import "./App.css";
import Counter from "./component/Counter";
import CounterProvider from "./ context/CountContextProvider";
import ProductList from "./component/Product/ProductList";

function App() {
  return (
    <>
      <ProductList />
      <CounterProvider>
        <Counter />
      </CounterProvider>
    </>
  );
}

export default App;

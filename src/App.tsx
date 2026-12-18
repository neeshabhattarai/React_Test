import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import "./App.css";
import Counter from "./component/Counter";
import CounterProvider from "./component/ context/CountContextProvider";
import ProductList from "./component/Product/ProductList";

const client = new QueryClient();
function App() {
  return (
    <QueryClientProvider client={client}>
      <ProductList/>
      <CounterProvider>
        <Counter />
      </CounterProvider>
    </QueryClientProvider>
  );
}

export default App;

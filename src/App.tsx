import "./App.css";
import Counter from "./component/Counter";
import CounterProvider from "./utils/CountContextProvider";

function App() {
  return (
    <CounterProvider>
      <Counter />
    </CounterProvider>
  );
}

export default App;

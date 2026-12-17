import { createContext, useContext, useState, type ReactNode } from "react";
import type { CountContextType } from "../typescript/CounterType.types";

const CountContext = createContext<CountContextType | null>(null);

const CounterProvider = ({ children }: { children: ReactNode }) => {
  const [count, setCount] = useState(0);
  const increment = () => {
    setCount((count) => count + 1);
  };
  const decrement = () => {
    setCount((count) => Math.max(0, count - 1));
  };
  return (
    <CountContext.Provider value={{ count, increment, decrement }}>
      {children}
    </CountContext.Provider>
  );
};

export const UseCounter = () => {
  const context = useContext(CountContext);
  if (context==null) {
    throw new Error("Count Context is null");
  }
  return context;
};

export default CounterProvider;

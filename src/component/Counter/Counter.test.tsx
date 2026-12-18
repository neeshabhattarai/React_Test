import { screen } from "@testing-library/dom";
import { describe, expect, it } from "vitest";
import userEvent from "@testing-library/user-event";
import { render } from "@testing-library/react";
import CounterProvider from "../../ context/CountContextProvider";
import Counter from "./Counter";

describe("Counter", () => {
  it("it checks count value", async () => {
    render(
      <CounterProvider>
        <Counter />
      </CounterProvider>,
    );
    expect(
      await screen.findByRole("paragraph", {
        name: "count",
      }),
    ).toBeInTheDocument();
  });

  it("it increment count value", async () => {
    const userInteraction = userEvent.setup();
    render(
      <CounterProvider>
        <Counter />
      </CounterProvider>,
    );
    const count = await screen.findByRole("paragraph", {
      name: "count",
    });
    const increment = screen.getByRole("button", {
      name: "increment",
    });
    expect(increment).toBeInTheDocument();
    await userInteraction.click(increment);
    expect(count).toHaveTextContent("1");
  });

  it("it decrement count value", async () => {
    const userInteraction = userEvent.setup();
    render(
      <CounterProvider>
        <Counter />
      </CounterProvider>,
    );
    const count = await screen.findByRole("paragraph", {
      name: "count",
    });
    const increment = screen.getByRole("button", {
      name: "increment",
    });
    expect(increment).toBeInTheDocument();
    await userInteraction.click(increment);
    expect(count).toHaveTextContent("1");
    const decrement = screen.getByRole("button", {
      name: "decrement",
    });
    expect(decrement).toBeInTheDocument();
    await userInteraction.click(decrement);
    expect(count).toHaveTextContent("0");
  });
});

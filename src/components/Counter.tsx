import { type JSX } from "@solidjs/web/jsx-runtime";
import { createSignal } from "solid-js";

export function Counter(): JSX.Element {
  const [count, setCount] = createSignal(0);

  const increment = () => setCount((prev) => prev + 1);
  const decrement = () => setCount((prev) => (prev > 0 ? prev - 1 : prev));
  return (
    <>
      <div class="grid w-[10.5rem] grid-cols-3 gap-2">
        <button class="w-12 p-0" onClick={decrement}>
          -
        </button>
        <input readonly class="w-16 min-w-16 p-0 text-center" value={count()} />
        <button class="w-12 p-0" onClick={increment}>
          +
        </button>
      </div>
    </>
  );
}

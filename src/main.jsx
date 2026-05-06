import { createRoot } from "react-dom/client";

const root = createRoot(document.getElementById("root"))

function Example() {
  return (
    <h1>This is React</h1>
  )
}
root.render(
  <div>
    <img src="/src/assets/react.svg" />
    <Example />
  </div>
)


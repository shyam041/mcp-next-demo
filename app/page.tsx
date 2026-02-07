import { addNumbers, multiplyNumbers } from "./actions";
import MathToolsUI from "./components/addNumbersInput";

export default function Home() {
  return <MathToolsUI addNumbers={addNumbers} multiplyNumbers={multiplyNumbers} />;
}

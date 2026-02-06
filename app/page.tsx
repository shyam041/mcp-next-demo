import { addNumbers } from "./actions";
import AddNumbersInput from "./components/addNumbersInput";

export default function Home() {
  return <AddNumbersInput addNumbers={addNumbers} />;
}

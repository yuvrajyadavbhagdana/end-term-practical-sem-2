import Child from "./Child";

function App() {
  const name = "Yuvraj";
  const age = 20;

  return (
    <div>
      <h1>Parent Component</h1>
      <Child name={name} age={age} />
    </div>
  );
}

export default App;
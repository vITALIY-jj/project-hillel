
import StatefulComponent from "./components/StatefulComponent";
import StatelessComponent from "./components/StatelessComponent";
import "./App.css";

function App() {
  return (
    <main className="container">
      <h1>React Stateful vs Stateless</h1>

      <StatefulComponent />

      <section>
        <h2>Stateless Component Example</h2>

        <StatelessComponent
          title="Example component"
          description="This component receives data through props and displays it."
        />
      </section>
    </main>
  );
}

export default App;

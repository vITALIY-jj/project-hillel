
import ControlledForm from "./components/ControlledForm";
import UncontrolledForm from "./components/UncontrolledForm";
import PostsList from "./components/PostsList";
import "./App.css";

function App() {
  return (
    <main className="container">
      <h1>React Components Practice</h1>

      <div className="forms">
        <ControlledForm />
        <UncontrolledForm />
      </div>

      <PostsList />
    </main>
  );
}

export default App;

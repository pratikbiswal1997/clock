import ClockName from "./components/ClockName";
import ClockTime from "./components/ClockTime";
import Slogan from "./components/Slogan";
import "./App.css";
function App() {
  return (
    <>
      <div className="container">
        <ClockName />
        <br />
        <Slogan />
        <br />

        <ClockTime />
        <br />
      </div>
    </>
  );
}

export default App;

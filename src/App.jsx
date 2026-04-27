import './App.css';
import { useState } from 'react';
import './theme.css';
import { FaRegSun, FaMoon } from "react-icons/fa6";

function App() {
  const [field, setField] = useState("React");
  const [level, setLevel] = useState("senior");
  const [counter, setCounter] = useState(0);
  const [theme, setTheme] = useState("dark");
  return (
    <div className={`App ${theme}`}>
      <h1>My field is {field}</h1>
      <button onClick={() => {
        setField(field === "React" ? "Angular" : "React")
      }}>change field</button>
      <br />
      <br />
      <h1>I am a {level}</h1>
      <button onClick={() => {
        setLevel(level === "senior" ? "mid" : "senior")
      }}>change level</button>
      <br />
      <br />
      <h1>Counter</h1>
      <button onClick={() => {
        setCounter(counter+1)
      }}>Counter {counter}</button>
      <br />
      <br />
      <div>
        <button onClick={() => {
          setTheme("light")
        }} style={{marginRight: "40px"}}>Light</button>
        <button onClick={() => {
          setTheme("dark")
        }} style={{marginRight: "40px"}}>Dark</button>
        <button onClick={() => {
          setTheme("pink")
        }}>Pink</button>
      </div>
      <div>
        <button onClick={() => {
          setTheme(theme === "dark" ? "light" : "dark")
        }} style={{marginTop: "40px", fontSize: "20px"}}>{theme === "dark" ? <FaRegSun /> : <FaMoon />}</button>
      </div>
    </div>
  )
}

export default App

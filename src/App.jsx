import { Link } from 'react-router-dom';
import './App.css';
import './theme.css';
import { useReducer } from 'react';
import { FaRegSun, FaMoon } from "react-icons/fa6";

const initialScore = {field: "React", level: "mid", count: 0, theme: "light"};

const reducer = (state, action) => {
  switch (action.type) {
    case "CHANGE_FIELD":
      return {...state, field: action.newValue}
    case "CHANGE_LEVEL":
      return {...state, level: action.newValue}
    case "COUNTER":
      return {...state, count: action.newValue}
    case "CHANGE_THEME":
      return {...state, theme: action.newValue}  
    default:
      return state;
  }
};

function App() {
  const [Data, dispatch] = useReducer(reducer, initialScore);
  return (
    <div className={`App ${Data.theme}`}>
      <h1>My field is {Data.field}</h1>
      <button onClick={() => {
         dispatch({ type: "CHANGE_FIELD", newValue: "Anglar" });
      }}>change field</button>
      <br /> <br />
      <h1> My level is {Data.level}</h1>
      <button onClick={() => {
         dispatch({ type: "CHANGE_LEVEL", newValue: "senior" });
      }}>change level</button>
      <br /> <br />
      <button onClick={() => {
         dispatch({ type: "COUNTER", newValue: Data.count+1 });
      }}>Counter {Data.count}</button>
      <br />
      <br />
      <div>
        <button onClick={() => {
          dispatch({ type: "CHANGE_THEME", newValue: "light" });
        }} style={{marginRight: "40px"}}>Light</button>
        <button onClick={() => {
          dispatch({ type: "CHANGE_THEME", newValue: "dark" });
        }} style={{marginRight: "40px"}}>Dark</button>
        <button onClick={() => {
          dispatch({ type: "CHANGE_THEME", newValue: "pink" });
        }}>Pink</button>
      </div>
      <div>
        <button onClick={() => {
          dispatch({ type: "CHANGE_THEME", newValue: Data.theme === "light" ? "dark" : "light" });
        }} style={{marginTop: "30px", fontSize: "18px"}}>{Data.theme === "light" ? <FaRegSun /> : <FaMoon />}</button>
      </div>
      <button style={{marginTop: "30px"}}><Link to="/Home">Go To Home Page</Link></button>
    </div>
  )
}

export default App

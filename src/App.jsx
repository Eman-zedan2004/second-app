import { Link } from 'react-router-dom';
import './App.css';
import './theme.css';
// import { useReducer } from 'react';
import { FaRegSun, FaMoon } from "react-icons/fa6";
import { useContext } from 'react';
import Data from './context/Data';

// const initialScore = {field: "React", level: "mid", count: 0, theme: "light"};

// const reducer = (state, action) => {
//   switch (action.type) {
//     case "CHANGE_FIELD":
//       return {...state, field: action.newValue}
//     case "CHANGE_LEVEL":
//       return {...state, level: action.newValue}
//     case "COUNTER":
//       return {...state, count: action.newValue}
//     case "CHANGE_THEME":
//       return {...state, theme: action.newValue}  
//     default:
//       return state;
//   }
// };

function App() {
  // const [Data, dispatch] = useReducer(reducer, initialScore);
  const {field, level, count, theme, changeField, changeLevel, changeCounter, changeTheme} = useContext(Data);
  return (
    <div className={`App ${theme}`}>
      <h1>My field is {field}</h1>
      <button onClick={() => {
        changeField()
      }}>change field</button>
      <br /> <br />
      <h1> My level is {level}</h1>
      <button onClick={() => {
        changeLevel()
      }}>change level</button>
      <br /> <br />
      <button onClick={() => {
        changeCounter()
      }}>Counter {count}</button>
      <br />
      <br />
      <div>
        <button onClick={() => {
          changeTheme("light")
        }} style={{marginRight: "40px"}}>Light</button>
        <button onClick={() => {
          changeTheme("dark")
        }} style={{marginRight: "40px"}}>Dark</button>
        <button onClick={() => {
          changeTheme("pink")
        }}>Pink</button>
      </div>
      <div>
        <button onClick={() => {
          changeTheme(theme === "dark" ? "light" : "dark")
        }} style={{marginTop: "30px", fontSize: "18px"}}>{theme === "dark" ? <FaRegSun /> : <FaMoon />}</button>
      </div>
      <button style={{marginTop: "30px"}}><Link to="/Home">Go To Home Page</Link></button>
    </div>
  )
}

export default App

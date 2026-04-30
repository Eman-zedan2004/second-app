import { createContext, useReducer } from "react";

const Data = createContext();
const initialData = { field: "React", level: "mid", count: 0, theme: "light" };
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

export function DataProvider({ children }) {
  const [firstState, dispatch] = useReducer(reducer, initialData);
  const changeField = () => {
    dispatch({ type: "CHANGE_FIELD", newValue: "Angular" });
  };
  const changeLevel = () => {
    dispatch({ type: "CHANGE_LEVEL", newValue: "senior" });
  };
  const changeCounter = () => {
  dispatch({ type: "COUNTER", newValue: firstState.count+1 });
  };
  const changeTheme = (newTheme) => {
  dispatch({ type: "CHANGE_THEME", newValue: newTheme });
  };

  return (
    <Data.Provider value={{ ...firstState, changeField, changeLevel, changeCounter, changeTheme }}>
      {children}
    </Data.Provider>
  );
}

export default Data;
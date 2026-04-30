import { useContext } from 'react';
import Data from './context/Data';
import { Link } from 'react-router-dom';

export default function Home() {
  const {field, level, theme} = useContext(Data);
  return (
    <div className={`App ${theme}`}>
      <h1>Home Page</h1>
      <h1>My field is {field}</h1>
      <h1> My level is {level}</h1>
      <button style={{marginTop: "30px"}}><Link to="/">Go To Welcome Page</Link></button>
    </div>
  );
}



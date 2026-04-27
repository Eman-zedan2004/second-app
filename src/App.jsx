import './App.css'

function App() {
  let field = "React"
  const changeField = () => {
    field = "Angular"
  }
  return (
    <>
      <h1>My field is {field}</h1>
      <button onClick={changeField}>change field</button>
    </>
  )
}

export default App

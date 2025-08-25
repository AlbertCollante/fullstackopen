const Hello = (props) => {
  return (
    <h1>
      <p>Hello {props.name}, you are {props.age} years old.</p>
    </h1>
  )
}

const App = () => {
  const name = 'Peter'
  const age = 30
  return (
    <div>
      <h1>Greetings</h1>
      <Hello name="Alice" age={25+10} />
      <Hello name={name} age={age} />
    </div>
  )
}

export default App

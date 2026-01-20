import './App.css';

function App() {
  let a = prompt('What is your name?');
  let b = prompt('Which color?'); 

  let c = new Date();
  let d = c.getDate();
  let e = c.getMonth() + 1; 
  let f = c.getFullYear();
let g = Math.floor(Math.random() * 101)
document.body.style.backgroundColor = b;

  return (
    <>
      <h1>
        Hello, my name is: <b>{a}</b>
      </h1>
      <h2>
        This is the day: {d}.{e}.{f}
      </h2>
      <p>A random number from 0 to 100:</p>
      <h3>{g}</h3>
    </>
  );
}

export default App;

import { Fragment, useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'


let name = "deepika";
let isLoged =true;
function App() {
  // const [count, setCount] = useState(0)

  return (
    <Fragment>
    <div className='container'>
      <h1 style={{backgroundColor: "grey", color: "black"}}>JSX-Javascript XMl</h1>
     <label htmlFor="user">UserName:</label>
      <input type="text"></input>

      <p>{name}</p>
      {
        isLoged && <p>Welcome to our Website</p>
      }
    </div>
   </Fragment>,
   <>
   <h2>Hello Team</h2>
   </>
  );
}

export default App

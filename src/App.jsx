

import './App.css'




const countriesPromise = fetch("https://countries.dev/countries")
.then(res=>res.json());

const bottlesPromise = fetch("./bottles.json")
.then(res=>res.json());


function App() {
 

  return (
    <>
  
    </>
  )
}

export default App


import { Suspense } from 'react';
import './App.css'
import Bottles from './components/bottles/Bottles';




const countriesPromise = fetch("https://countries.dev/countries")
.then(res=>res.json());

const bottlesPromise = fetch("./bottles.json")
.then(res=>res.json());


function App() {
 

  return (
    <>
    <Suspense fallback={<h2>Loading,,,</h2>}>
<Bottles bottlesPromise={bottlesPromise}></Bottles>
    </Suspense>
 
    </>
  )
}

export default App

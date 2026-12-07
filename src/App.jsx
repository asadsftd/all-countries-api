
import { Suspense } from 'react'
import './App.css'
import Countries from './component/countries/Countries'
function App() {
  const countriesPromise = fetch("https://countries.dev/countries")
  .then(res=>res.json());

  return (
    <>
     <Suspense fallback={<h2>Loading,,,,,,</h2>}>
      <Countries countriesPromise={countriesPromise}></Countries>
     </Suspense>
    </>
  )
}

export default App

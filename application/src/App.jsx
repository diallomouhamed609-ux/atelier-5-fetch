import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [ordinateur, setOrdinateur] = useState ([]);

  useEffect(()=> {
    fetch("/ordi.json")
      .then((response) => response.json())
      .then((ordinateur) => setOrdinateur(ordinateur))
      .catch((error) => console.error("il ya une erreure", error));
      
  }, []);

  return (
    <>
      <h1>types d'ordinateur</h1>
        <table class="table">
          <thead>
            <tr>
              <th>Nom</th>
              <th>Prix</th>
              <th>Disque</th>
            </tr>
          </thead>
          <tbody>
            {ordinateur.map((element) => (
            <tr key={element.id}>  
              <td>{element.nom}</td>
              <td>{element.prix}</td>
              <td>{element.disque}</td>
            </tr>
            )
          )}
          </tbody>
        </table>
      
        {/* {ordinateur.map((element) => (
        <li key = {element.id}>
         {element.id} {element.nom}: {element.prix}: {element.disque}
        </li>
        ))} */}
     
    </>
  )
}

export default App

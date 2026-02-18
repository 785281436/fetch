import './App.css'
import { useEffect, useState } from 'react'
import axios from 'axios'

function App() {
  const [jour, setJour] = useState([])
  const [ordinateurs, setOrdinateurs] = useState([])

  useEffect(() => {
    // Chargement des jours avec axios
    axios
      .get('/jour.json')
      .then((response) => {
        setJour(response.data)
      })
      .catch((error) => {
        console.error('Erreur lors du chargement de jour.json :', error)
      })

    // Chargement des ordinateurs avec axios
    axios
      .get('/ordinateurs.json')
      .then((response) => {
        setOrdinateurs(response.data)
      })
      .catch((error) => {
        console.error('Erreur lors du chargement de ordinateurs.json :', error)
      })
  }, [])

  return (
    <div className="container">
      <h1> Jours de la semaine</h1>
      <table className="tableau">
        <thead>
          <tr>
            <th>N°</th>
            <th>Jour</th>
            <th>Matière</th>
          </tr>

        </thead>
        <tbody>
          {jour.map((item, index) => (
            <tr key={item.id}>
              <td>{index + 1}</td>
              <td>{item.day}</td>
              <td>{item.matiere}</td>
            </tr>
          ))}
        </tbody>
      </table>


      <h1> Ordinateurs</h1>
      <table className="tableau">
        <thead>
          <tr>
            <th>N°</th>
            <th>Nom</th>
            <th>Marque</th>
            <th>Prix (F&nbsp;CFA)</th>
            <th>Disque</th>
          </tr>
        </thead>


        <tbody>
          {ordinateurs.map((pc, index) => (
            <tr key={pc.id}>
              <td>{index + 1}</td>
              <td>{pc.nom}</td>
              <td>{pc.marque}</td>
              <td>{pc.prix}</td>
              <td>{pc.disque}</td>
            </tr>
          ))}
        </tbody>

        
      </table>
    </div>
  )
}

export default App

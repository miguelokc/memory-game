import { use, useEffect, useState } from 'react'
import Scoreboard from './components/Scoreboard'
import CardGrid from './components/CardGrid'
import Card from './components/Card'

function App() {
  const [cards, setCards] = useState([])
  const [score, setScore] = useState(0)
  const [bestScore, setBestScore] = useState(0)

  useEffect(()=>{
    fetchPokemon()
  },[])
  
  async function fetchPokemon() {
    try{
      const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=12')
      const data = await response.json()

      const pokemonData = await Promise.all(
        data.results.map(async(pokemon) => {
          const res = await fetch(pokemon.url)
          const details = await res.json()

          return{
            id: details.id,
            name: details.name,
            image: details.sprites.front_default,
            clicked: false,
          }
        })
      )
      setCards (shuffleCards(pokemonData))
    } catch(error){
      console.error('Error fetching Pokemon', error)
    }
  }

  function cardClick(id){
    const clickedCard = cards.find(card => card.id === id)

    if (clickedCard.clicked){
      setScore(0)
      setCards(cards.map(card => ({...card, clicked: false})))
    } else {
      const newScore = score + 1 
      setScore(newScore)
      setBestScore(Math.max(bestScore, newScore))
        
    setCards(shuffleCards(
        cards.map(card => 
          card.id === id ? {...card, clicked: true} : card
        )
      ))
    }
  }

  function shuffleCards(array){
    return [...array].sort(()=> Math.random() - 0.5)
  }
    

    return (
      <div>
        <h1>Memory Game</h1>
        <Scoreboard score = {score} bestScore={bestScore}/>
        <CardGrid>
          {cards.map((card)=>(
            <Card
              key={card.id}
              image = {card.image}
              name = {card.name}
              onClick={()=> cardClick(card.id)}
            />
          ))}
        </CardGrid>
      </div>
  )
}
export default App

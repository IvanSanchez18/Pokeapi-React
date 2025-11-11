import { useState, useEffect } from 'react'
import './App.css'
import PokeCard from './components/PokeCard/pokeCard'


function App() {
  const [pokemonList, setPokemonList] = useState([]);

  useEffect(() => {
    fetch("https://pokeapi.co/api/v2/pokemon?limit=1328")
      .then(res => res.json())
      .then(data => {
        Promise.all(data.results.map(pokemon =>
          fetch(pokemon.url).then(res => res.json())
        )).then(fullData => {
          setPokemonList(fullData);
        });
      });
  }, []);

  return (
    <>
      <main>
        {pokemonList.map((pokemon, index) => (
          <PokeCard
            key={index}
            name={pokemon.name}
            image={pokemon.sprites.front_default}
            type={pokemon.types[0]?.type.name}
            type2={pokemon.types[1]?.type.name || ''}
          />
        ))}
      </main>

    </>
  )
}

export default App

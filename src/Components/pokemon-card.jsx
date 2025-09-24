import "./pokemon-card.css";
import { useState, useEffect } from "react";

export default function Pokemoncards() {
  const [pokemon, setpokemon] = useState([]);
  const [loadimg, setloadimg] = useState(true);
  const [error, seterror] = useState(null);
  const [search, setsearch] = useState("");

  let Api = "https://pokeapi.co/api/v2/pokemon?limit=500";

  let PokemoncardsData = async () => {
    try {
      let res = await fetch(Api);
      let data = await res.json();

      let detailPokemonData = data.results.map(async (curPokemn) => {
        let res = await fetch(curPokemn.url);
        let data = await res.json();
        return data;
      });

      let detailResponse = await Promise.all(detailPokemonData);
      setpokemon(detailResponse);
      console.log(detailResponse);

      setloadimg(false);
    } catch (error) {
      console.log(error);
      seterror(error);
      setloadimg(true);
    }
  };

  useEffect(() => {
    PokemoncardsData();
  }, []);

  let searchData = pokemon.filter((curCard) => {
    return curCard.name.toLowerCase().includes(search.toLowerCase());
  });

  if (loadimg) {
    return <div className="loader"></div>;
  }
  if (error) {
    return <h1>{error.message}</h1>;
  }
  return (
    <>
      <header className="header">
        <h1 className="title">Lets Catch Pokemon</h1>
        <input
          type="search"
          name="search"
          placeholder="Search Pokémon..."
          className="search-box"
          value={search}
          onChange={(e) => setsearch(e.target.value)}
        />
      </header>

      <section>
        <ul className="pokemon-card-container">
          {searchData.map((curpok) => {
            return (
              <li key={curpok.id} className="pokemon-card">
                <img
                  src={curpok.sprites.other.dream_world.front_default}
                  alt=""
                />
                <div className="pok-name">
                  <h1>{curpok.name}</h1>
                </div>
                <div className="pok-type">
                  <p>
                    {curpok.types
                      .map((curType) => curType.type.name)
                      .join(", ")}
                  </p>
                </div>
                <div className="grid-three-cols">
                  <p>
                    <span>Height: </span>
                    {curpok.height}
                  </p>
                  <p>
                    <span>Weight: </span>
                    {curpok.weight}
                  </p>
                  <p>
                    <span>Speed: </span>
                    {curpok.stats[5].base_stat}
                  </p>
                  <p>
                    <span>Experience: </span>
                    {curpok.base_experience}
                  </p>
                  <p>
                    <span>Attack: </span>
                    {curpok.stats[1].base_stat}
                  </p>
                  <p>
                    <span>Ability : </span>
                    {curpok.abilities
                      .map((abilityInfo) => abilityInfo.ability.name)
                      .slice(0, 1)
                      .join(", ")}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}

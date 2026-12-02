// import { allCharacters } from "../data/data";
import "./App.css";
import CharacterDetails from "./components/CharacterDetails";
import CharacterList from "./components/CharacterList";
import Navbar, { Favorite, Search } from "./components/Navbar";
import { useState } from "react";
import { useEffect } from "react";
import { toast, Toaster } from "react-hot-toast";
import axios from "axios";
import Modal from "./components/Modal";
import useCharacters from "./hooks/useCharacters";
import useLocalStorage from "./hooks/useLocalStorage";
function App() {
  const [query, setQuery] = useState("");
  const { isLoading, characters } = useCharacters(query);
  const [selectedId, setSelectedId] = useState(null);
  const [favorite, setFavorite] = useLocalStorage("FAVORITES", []);

  const handleSelectCharacter = (id) => {
    setSelectedId((prevId) => (prevId == id ? null : id));
  };
  const isCharacterFav = favorite.map((item) => item.id).includes(selectedId);
  const handleAddFavorit = (item) => {
    console.log(item);
    isCharacterFav ? null : setFavorite((preFav) => [...preFav, item]);
  };

  const handleDeleteFavorite = (id) => {
    setFavorite((preFave) => preFave.filter((item) => item.id !== id));
  };

  return (
    <div className="app">
      <Toaster />
      <Navbar numOfCharacter={characters.length}>
        <Search query={query} setQuery={setQuery} />
        <Favorite favorite={favorite} onDelete={handleDeleteFavorite} />
      </Navbar>
      <div className="main">
        <CharacterList
          characters={characters}
          isLoading={isLoading}
          onSelectCharacter={handleSelectCharacter}
          selectedId={selectedId}
        />
        <CharacterDetails
          selectedId={selectedId}
          onAddFavorit={handleAddFavorit}
          isCharacterFav={isCharacterFav}
        />
      </div>
    </div>
  );
}
export default App;

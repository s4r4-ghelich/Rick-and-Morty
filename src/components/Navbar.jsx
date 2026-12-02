import { HeartIcon, TrashIcon } from "@heroicons/react/24/outline";
import { Children, useState } from "react";
import Modal from "./Modal";
import { Character } from "./CharacterList";

function Navbar({ numOfCharacter, children }) {
  return (
    <nav className="navbar">
      <div className="navbar__logo">LOGO 😍</div>
      <div className="navbar__result">Found {numOfCharacter} character</div>
      {children}
    </nav>
  );
}

export default Navbar;

export function Search({ query, setQuery }) {
  return (
    <input
      type="text"
      className="text-field"
      placeholder="search..."
      value={query}
      onChange={(e) => setQuery(e.target.value)}
    />
  );
}

export function Favorite({ favorite, onDelete }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div>
      <Modal title="favorit modal" open={isOpen} onOpen={setIsOpen}>
        {favorite.map((character) => (
          <Character key={character.id} item={character}>
            <button
              className="icon red"
              key={character.id}
              onClick={() => onDelete(character.id)}
            >
              <TrashIcon />
            </button>
          </Character>
        ))}
      </Modal>
      <button className="heart" onClick={() => setIsOpen((is) => !is)}>
        <HeartIcon className="icon" />
        <span className="badge">{favorite.length}</span>
      </button>
    </div>
  );
}

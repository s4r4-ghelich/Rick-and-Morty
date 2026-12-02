import { ArrowUpCircleIcon } from "@heroicons/react/24/outline";
import { useState, useEffect } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import Loader from "./Loader";

function CharacterDetails({ selectedId, onAddFavorit, isCharacterFav }) {
  const [singleCharacter, setSingleCharacter] = useState(null);
  const [isLoading, setIsLOading] = useState(false);
  const [episodes, setEpisode] = useState([]);

  useEffect(() => {
    async function fetchData() {
      try {
        setIsLOading(true);
        const { data } = await axios.get(
          `https://rickandmortyapi.com/api/character/${selectedId}`
        );
        setSingleCharacter({ data });

        const episodesId = data.episode.map((e) => e.split("/").at(-1));
        const { data: episodesData } = await axios.get(
          `https://rickandmortyapi.com/api/episode/${episodesId}`
        );

        setEpisode([episodesData].flat().slice(0, 7));
      } catch (error) {
        toast.error(error.response.data.error);
      } finally {
        setIsLOading(false);
      }
    }
    if (selectedId) fetchData();
  }, [selectedId]);

  if (!singleCharacter || !selectedId)
    return (
      <div style={{ flex: 1, color: "white" }}>please select a character</div>
    );
  if (isLoading)
    return (
      <div style={{ flex: 1, color: "white" }}>
        <Loader />
      </div>
    );

  return (
    <div style={{ flex: 1 }}>
      <CharacterSubInfo
        singleCharacter={singleCharacter}
        isCharacterFav={isCharacterFav}
        onAddFavorit={onAddFavorit}
      />

      <EpisodesList episodes={episodes} />
    </div>
  );
}

export default CharacterDetails;

function CharacterSubInfo({ singleCharacter, isCharacterFav, onAddFavorit }) {
  return (
    <div className="character-detail">
      <img
        src={singleCharacter.data.image}
        alt={singleCharacter.data.name}
        className="character-detail__img"
      />
      <div className="character-detail__info">
        <h3 className="name">
          <span>{singleCharacter.data.gender === "Male" ? "👨🏻‍💼" : "👩🏻‍💼"}</span>
          <span> {singleCharacter.data.name}</span>
        </h3>
        <div className="info">
          <span
            className={`status ${
              singleCharacter.data.status === "Dead" ? "red" : ""
            }`}
          ></span>
          <span> {singleCharacter.data.status}</span>
          <span> - {singleCharacter.data.species}</span>
        </div>
        <div className="location">
          <p>Last known Location:</p>
          <p>{singleCharacter.data.location.name}</p>
        </div>
        <div className="action">
          {isCharacterFav ? (
            <button className="btn btn--secondary">is your favorite</button>
          ) : (
            <button
              className="btn btn--primary"
              onClick={() => onAddFavorit(singleCharacter.data)}
            >
              Add to Favorit
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
function EpisodesList({ episodes }) {
  const [sortBy, setSortedBy] = useState(true);

  let sortedEpisodes;
  if (sortBy) {
    sortedEpisodes = [...episodes].sort(
      (a, b) => new Date(a.created) - new Date(b.created)
    );
  } else {
    sortedEpisodes = [...episodes].sort(
      (a, b) => new Date(b.created) - new Date(a.created)
    );
  }

  return (
    <div className="character-episodes">
      <div className="title">
        <h2>List Of Episodes</h2>
        <button className="icon" onClick={() => setSortedBy((is) => !is)}>
          <ArrowUpCircleIcon style={{ rotate: sortBy ? "0deg" : "180deg" }} />
        </button>
      </div>
      <ul>
        {sortedEpisodes.map((item, index) => (
          <li key={item.id}>
            <div>
              {String(index + 1).padStart(2, "0")} - {item.episode} :{" "}
              <strong>{item.name}</strong>
            </div>
            <div className="badge badge--secondary">{item.air_date}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}

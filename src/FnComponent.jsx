import { useState, useEffect } from "react";
import GalleryDogs from "./GalleryDogs";
import DogBreeds from "./DogBreeds";

const FnComponent = () => {
  const [num, setNum] = useState(3);
  const [count, setCount] = useState(0);
  const [breeds, setBreeds] = useState({}); // Поднимаем breeds сюда
  const [selectedBreed, setSelectedBreed] = useState(""); // Поднимаем selectedBreed сюда

  useEffect(() => {
    fetch("https://dog.ceo/api/breeds/list/all")
      .then((res) => res.json())
      .then((data) => setBreeds(data.message));
  }, []);

  const handleChangeNum = (event) => {
    setNum(event.target.value);
  };

  const handleBreedChange = (event) => {
    setSelectedBreed(event.target.value);
  };

  return (
    <>
      <p>Картинки обновлены {count} раз(а)</p>

      <div>
        Показать
        <input
          type="number"
          min="1"
          max="50"
          value={num}
          onChange={handleChangeNum}
        />
        <button onClick={() => setCount((prevCount) => prevCount + 1)}>
          обновить
        </button>
      </div>

      <div>
        <select value={selectedBreed} onChange={handleBreedChange}>
          <option value="">Выберите породу</option>
          {Object.keys(breeds).map((breed) => (
            <option key={breed} value={breed}>
              {breed}
            </option>
          ))}
        </select>
      </div>

      {selectedBreed ? (
        <DogBreeds breed={selectedBreed} number={num} up={count} />
      ) : (
        <GalleryDogs number={num} up={count} />
      )}
    </>
  );
};

export default FnComponent;

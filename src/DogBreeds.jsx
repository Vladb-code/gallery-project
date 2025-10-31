import { useState, useEffect } from "react";

const DogBreeds = ({ breed, number, up }) => {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (breed) {
      setLoading(true);
      fetch(`https://dog.ceo/api/breed/${breed}/images/random/${number}`)
        .then((res) => res.json())
        .then((data) => {
          setImages(data.message);
          setLoading(false);
        });
    }
  }, [breed, up]);

  return (
    <>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "10px",
          justifyContent: "center",
          maxWidth: "660px",
          margin: "0 auto",
        }}
      >
        {loading ? (
          <p>Загрузка породы...</p>
        ) : (
          images.map((img, i) => (
            <img
              key={i}
              src={img}
              style={{ width: "200px", height: "200px" }}
            />
          ))
        )}
      </div>
    </>
  );
};

export default DogBreeds;

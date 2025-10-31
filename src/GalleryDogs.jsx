import { useState, useEffect } from "react";

const GalleryDogs = ({ number, up }) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetch(`https://dog.ceo/api/breeds/image/random/${number}`)
      .then((response) => response.json())
      .then((data) => {
        setData(data.message);
        setLoading(false);
      });
  }, [up]);

  return (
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
        <p>Загрузка...</p>
      ) : (
        data.map((url, index) => (
          <img
            key={index}
            src={url}
            style={{
              width: "200px",
              height: "200px",
            }}
          />
        ))
      )}
    </div>
  );
};

export default GalleryDogs;

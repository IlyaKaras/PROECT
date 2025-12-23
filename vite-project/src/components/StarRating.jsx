import { movies } from "../storage/movie_data";
import StarImg from "../assets/Zvezdochka.jpg";
import GreyStarImg from "../assets/ZvezdochkaGrey.jpg";
import { useState } from "react";

function StarRating({ title }) {
  const movie = movies.find((item) => item.title === title);
  const [rating, setRating] = useState(movie?.star ?? 0);

  const handleClick = (value) => {
    setRating(value);
    movie.star = value; 
  };

  return (
    <div className="starRating">
      {[1, 2, 3, 4, 5].map((value) => (
        <img
          key={value}
          src={value <= rating ? StarImg : GreyStarImg}
          alt={value <= rating ? "Заполненная звезда" : "Пустая звезда"}
          style={{ cursor: "pointer" }}
          onClick={() => handleClick(value)}
        />
      ))}
    </div>
  );
}

export default StarRating;

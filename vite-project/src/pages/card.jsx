import { useParams } from "react-router-dom";
import { movies } from "../storage/movie_data";
import StarRating from "../components/StarRating";
import ToggleButton from "@mui/material/ToggleButton";
import CheckIcon from "@mui/icons-material/Check";
import { useMemo, useState } from "react";
import { users } from "../storage/profile_data";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";

function CardPage() {
  const param = useParams();
  const movie = useMemo(
    () => movies.find((m) => m.title === param.title),
    [param.title]
  );

  const initiallySelected = useMemo(() => {
    const user = users[0];
    return user?.favorite?.some((fav) => fav.title === movie?.title) || false;
  }, [movie]);
  const [selected, setSelected] = useState(initiallySelected);

  if (!movie) {
    return <Typography variant="h5">Фильм не найден</Typography>;
  }

  const handleToggleFavorite = () => {
    users.forEach((user) => {
      if (selected) {
        user.favorite = user.favorite.filter((fav) => fav.title !== movie.title);
      } else {
        const exists = user.favorite.some((fav) => fav.title === movie.title);
        if (!exists) {
          user.favorite.push(movie);
        }
      }
    });
    setSelected((prev) => !prev);
  };

  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: { xs: "1fr", md: "360px 1fr" },
        gap: 3,
        p: 3,
        color: "#fff",
        backgroundColor: "#141414",
        minHeight: "calc(100vh - 60px)",
      }}
    >
      <Card sx={{ backgroundColor: "#1c1c1c", color: "#fff" }}>
        <CardMedia component="img" height="540" image={movie.img} alt={movie.title}/>
      </Card>

      <Card sx={{ backgroundColor: "#1c1c1c", color: "#fff" }}>
        <CardContent>
          <Typography variant="h4">{movie.title}</Typography>
          <Typography variant="body1" sx={{ color: "#bbb" }}>Год: {movie.year}</Typography>
          <Typography variant="body1" sx={{ color: "#bbb" }}>Жанр: {movie.genre}</Typography>
          <Typography variant="body1" sx={{ color: "#bbb" }}>Режиссёр: {movie.director}</Typography>

          <StarRating title={movie.title} />

          <ToggleButton
            value="check"
            selected={selected}
            onClick={handleToggleFavorite}
            sx={{
              backgroundColor: selected ? "#E50914" : "#2a2a2a",
              color: "#fff",
              "&.Mui-selected": { backgroundColor: "#E50914", color: "#fff" },
            }}
          >
            <CheckIcon sx={{ mr: 1 }} />
            {selected ? "В избранном" : "Добавить в избранное"}
          </ToggleButton>

          <Box sx={{ mt: 3 }}>
            <Button
              variant="contained"
              sx={{ backgroundColor: "#E50914" }}
            >
              Смотреть
            </Button>
            <Button
              variant="outlined"
              sx={{ borderColor: "#aaa", color: "#fff", ml: 2 }}
              onClick={() => window.open(movie.trailer, "_blank")}
            >
              Трейлер
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}

export default CardPage;

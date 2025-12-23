import { useState } from "react";
import { movies } from "../storage/movie_data";
import { NavLink } from "react-router-dom";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";

function Main() {
  const [searchTerm, setSearchTerm] = useState("");

  const genre = [...new Set(movies.map((item) => item.genre))];

  const filteredMovies = movies.filter((m) =>
    m.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const sortedMovies = [...filteredMovies].sort((a, b) =>
    a.title.localeCompare(b.title)
  );

  return (
    <>
      <div className="genreBar">
        {genre.map((item) => (
          <NavLink key={item} to={"/" + item}>
            {item}
          </NavLink>
        ))}
      </div>

      {/* Поиск */}
      <input
        type="text"
        placeholder="Найти фильм..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{
          padding: "10px",
          margin: "20px",
          borderRadius: "5px",
          border: "1px solid #E50914",
          backgroundColor: "#1c1c1c",
          color: "#fff",
        }}
      />

      {/* Сетка фильмов */}
      <Grid container spacing={2} sx={{ marginTop: 2 }}>
        {sortedMovies.map((item) => (
          <Grid item xs={12} sm={6} md={4} key={item.title}>
            <Card
              sx={{
                maxWidth: 250,
                backgroundColor: "#1c1c1c",
                color: "#fff",
                borderRadius: "8px",
                transition: "transform 0.3s",
                "&:hover": { transform: "scale(1.05)" },
              }}
            >
              <NavLink
                to={"/" + item.title}
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <CardMedia
                  component="img"
                  height="350"
                  image={item.img}
                  alt={item.title}
                />
                <CardContent>
                  <Typography gutterBottom variant="h6">
                    {item.title}
                  </Typography>
                  <Typography variant="body2" color="gray">
                    Жанр: {item.genre} <br />
                    Год: {item.year}
                  </Typography>
                </CardContent>
              </NavLink>
            </Card>
          </Grid>
        ))}
      </Grid>
    </>
  );
}

export default Main;

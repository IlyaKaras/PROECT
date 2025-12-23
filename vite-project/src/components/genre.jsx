import { movies } from "../storage/movie_data";
import { useParams, NavLink } from "react-router-dom";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";

function Genre() {
  const param = useParams();

  const filteredMovies = movies.filter((item) => item.genre === param.genre);
  const sortedMovies = [...filteredMovies].sort((a, b) =>
    a.title.localeCompare(b.title)
  );

  return (
    <Box sx={{ p: 3, backgroundColor: "#141414", minHeight: "100vh" }}>
      <Typography variant="h5" sx={{ color: "#fff", mb: 2, fontWeight: 700 }}>
        Жанр: {param.genre}
      </Typography>

      <Grid container spacing={2}>
        {sortedMovies.map((item) => (
          <Grid item xs={12} sm={6} md={3} key={item.title}>
            <Card
              sx={{
                maxWidth: 260,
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
                  height="360"
                  image={item.img}
                  alt={item.title}
                />
                <CardContent>
                  <Typography gutterBottom variant="subtitle1">
                    {item.title}
                  </Typography>
                  <Typography variant="body2" color="gray">
                    {item.year}
                  </Typography>
                </CardContent>
              </NavLink>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export default Genre;

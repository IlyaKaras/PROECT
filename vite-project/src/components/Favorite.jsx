import { users } from "../storage/profile_data";
import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";

function Favorite() {
  const user = users[0]; // при необходимости замени на активного пользователя
  const favorites = user?.favorite ?? [];

  return (
    <Box sx={{ p: 2, backgroundColor: "#141414", borderRadius: "8px" }}>
      <Typography variant="h6" sx={{ color: "#fff", mb: 2, fontWeight: 700 }}>
        Избранное
      </Typography>

      <Grid container spacing={2}>
        {favorites.length === 0 ? (
          <Grid item xs={12}>
            <Typography sx={{ color: "#aaa" }}>
              У вас пока нет избранных фильмов.
            </Typography>
          </Grid>
        ) : (
          favorites.map((item) => (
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
                    {item.year} • {item.genre}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))
        )}
      </Grid>
    </Box>
  );
}

export default Favorite;

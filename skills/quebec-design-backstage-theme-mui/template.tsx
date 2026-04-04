import {
  AppBar,
  Box,
  Button,
  Card,
  CardContent,
  Tab,
  Tabs,
  TextField,
  Typography,
} from "@mui/material";

export function BackstageMuiThemePreview() {
  return (
    <Box
      sx={{
        display: "grid",
        gap: 3,
        p: 3,
        backgroundColor: "background.default",
      }}
    >
      <Card variant="outlined">
        <CardContent>
          <Typography variant="h1" gutterBottom>
            Apercu du theme MUI
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
            Utiliser ce gabarit pour verifier rapidement palette, typographie, rayons et etats.
          </Typography>
          <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
            <Button variant="contained">Action principale</Button>
            <Button variant="outlined">Action secondaire</Button>
          </Box>
        </CardContent>
      </Card>

      <AppBar position="static" color="transparent" elevation={0}>
        <Tabs value={0} aria-label="Apercu de navigation">
          <Tab label="Vue d ensemble" />
          <Tab label="Services" />
          <Tab label="Parametres" />
        </Tabs>
      </AppBar>

      <TextField
        label="Nom du service"
        defaultValue="Catalogue interne"
        helperText="Verifier les etats focus, helper text et contraste"
      />
    </Box>
  );
}

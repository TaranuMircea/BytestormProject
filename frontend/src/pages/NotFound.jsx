import { Box, Typography, Button, Container } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";

const NotFound = () => {
  return (
    <Container maxWidth="sm" sx={{ textAlign: "center", mt: 10 }}>
      <Typography variant="h1" component="div" color="error" gutterBottom>
        404
      </Typography>
      <Typography variant="h5" gutterBottom>
        Pagina nu a fost găsită
      </Typography>
      <Typography variant="body1" sx={{ mb: 4 }}>
        Linkul accesat nu corespunde unei pagini existente.
      </Typography>
      <Button component={RouterLink} to="/" variant="contained" color="primary">
        Înapoi la Dashboard
      </Button>
    </Container>
  );
};

export default NotFound;

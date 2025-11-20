// src/ServerUnavailable.jsx
import { Container, Typography, Button, Box, Paper } from "@mui/material";
import CloudOffIcon from "@mui/icons-material/CloudOff";
import RefreshIcon from "@mui/icons-material/Refresh";

export default function ServerUnavailable({ onRetry }) {
  return (
    <Container maxWidth="sm" sx={{ textAlign: 'center', mt: 10 }}>
      <Paper elevation={12} sx={{ p: 5, borderRadius: 3 }}>
        <CloudOffIcon sx={{ fontSize: 80, color: 'secondary.main', mb: 3 }} />
        <Typography variant="h4" component="h2" color="secondary" sx={{ fontWeight: 700, mb: 2 }}>
          Serveur Indisponible
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          Nous sommes désolés, mais le service backend est actuellement injoignable ou rencontre une erreur critique. Veuillez réessayer plus tard.
        </Typography>
        <Button
          variant="contained"
          color="primary"
          onClick={onRetry}
          startIcon={<RefreshIcon />}
          size="large"
        >
          Réessayer
        </Button>
      </Paper>
    </Container>
  );
}
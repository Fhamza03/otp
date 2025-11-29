// src/UserDetails.jsx
import { useState, useEffect } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { Container, Typography, Button, Box, Card, CardContent, Chip } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBackIosNew";
import EditIcon from "@mui/icons-material/Edit";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";
import BadgeIcon from "@mui/icons-material/Badge";

export default function UserDetails({ user: propUser, onApiError }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const [user, setUser] = useState(propUser || location.state?.user || null);
  const BACKEND_URL = "/api";

  useEffect(() => {
    // Si aucun user n’est fourni via props ou state, fetch depuis l’API
    if (!user) {
      fetch(`${BACKEND_URL}/user/get/${id}`)
        .then((res) => {
          if (!res.ok) throw new Error(`Erreur HTTP ${res.status}`);
          return res.json();
        })
        .then((data) => setUser(data))
        .catch((err) => {
          console.error("Erreur fetch user:", err);
          onApiError && onApiError(err.message, err.status || 0);
        });
    }
  }, [id, user, onApiError]);

  if (!user) return <Typography>Chargement de l’utilisateur...</Typography>;

  return (
    <Container maxWidth="sm">
      <Button
        onClick={() => navigate("/users")}
        startIcon={<ArrowBackIcon />}
        variant="text"
        color="inherit"
        sx={{ mb: 3 }}
      >
        Retour à la liste
      </Button>

      <Card elevation={10} sx={{ borderRadius: 3, transition: "0.3s" }}>
        <CardContent>
          <Box sx={{ borderBottom: 2, borderColor: "primary.main", pb: 2, mb: 3 }}>
            <Typography variant="h3" component="div" color="primary" sx={{ fontWeight: 800 }}>
              {user.nom} {user.prenom}
            </Typography>
            <Chip
              label={`ID: ${user.userId}`}
              color="primary"
              variant="outlined"
              size="small"
              sx={{ mt: 1, fontWeight: 600 }}
            />
          </Box>

          <Box sx={{ "& > p": { mb: 1.5 } }}>
            <Typography variant="body1">
              <BadgeIcon sx={{ verticalAlign: "middle", mr: 1, color: "text.secondary" }} />
              <strong>Username :</strong> {user.username}
            </Typography>
            <Typography variant="body1">
              <EmailIcon sx={{ verticalAlign: "middle", mr: 1, color: "text.secondary" }} />
              <strong>Email :</strong> {user.email}
            </Typography>
            <Typography variant="body1">
              <PhoneIcon sx={{ verticalAlign: "middle", mr: 1, color: "text.secondary" }} />
              <strong>Téléphone :</strong> {user.phoneNumber}
            </Typography>
          </Box>

          <Box sx={{ mt: 4, textAlign: "right" }}>
            <Button
              onClick={() => navigate(`/users/${user.userId}/edit`)}
              variant="contained"
              color="secondary"
              size="large"
              startIcon={<EditIcon />}
            >
              Modifier
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Container>
  );
}

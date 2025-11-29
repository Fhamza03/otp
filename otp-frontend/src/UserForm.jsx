import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  Container,
  TextField,
  Button,
  Typography,
  Box,
  Paper,
} from "@mui/material";
import SaveIcon from "@mui/icons-material/Save";
import CancelIcon from "@mui/icons-material/Cancel";
import LockIcon from "@mui/icons-material/Lock";

export default function UserForm({ title, onApiError }) {
  const BACKEND_URL = "/api";
  const navigate = useNavigate();
  const { id } = useParams(); // récupère l'id depuis l'URL
  const [user, setUser] = useState(null);
  const [form, setForm] = useState({
    nom: "",
    prenom: "",
    email: "",
    username: "",
    password: "",
    phoneNumber: "",
  });

  // Si on a un id (edit), récupérer les infos de l'utilisateur
  useEffect(() => {
    if (id) {
      fetch(`${BACKEND_URL}/user/get/${id}`)
        .then((res) => {
          if (!res.ok) throw new Error(`Erreur HTTP ${res.status}`);
          return res.json();
        })
        .then((data) => {
          setUser(data);
          setForm({
            nom: data.nom || "",
            prenom: data.prenom || "",
            email: data.email || "",
            username: data.username || "",
            password: "",
            phoneNumber: data.phoneNumber || "",
          });
        })
        .catch((err) => {
          console.error("Erreur fetch user:", err);
          onApiError(err.message || "Erreur de connexion", 0);
        });
    }
  }, [id, onApiError]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const method = user ? "PUT" : "POST";
    const url = user
      ? `${BACKEND_URL}/user/update/${user.userId}` // PUT pour éditer
      : `${BACKEND_URL}/user/create`;              // POST pour créer

    const dataToSend = { ...form };
    if (user && !dataToSend.password) delete dataToSend.password;

    fetch(url, {
      method: method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(dataToSend),
    })
      .then(async (res) => {
        if (res.status === 204) return {};
        if (!res.ok) {
          const status = res.status;
          const errorBody = await res.json().catch(() => ({ message: `Erreur HTTP ${status}` }));
          throw { message: errorBody.message || `Erreur HTTP ${status}`, status };
        }
        return res.json();
      })
      .then(() => {
        navigate("/users"); // redirection après succès
      })
      .catch((err) => {
        console.error("Erreur SUBMIT:", err);
        onApiError(err.message || "Erreur de connexion", err.status || 0);
      });
  };

  const handleCancel = () => {
    navigate("/users");
  };

  return (
    <Container maxWidth="sm">
      <Paper elevation={8} sx={{ p: 4, borderRadius: 3 }}>
        <Typography variant="h4" color="primary" component="h2" sx={{ mb: 4, fontWeight: 700 }}>
          {title}
        </Typography>

        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{
            "& .MuiTextField-root": { m: 1, width: "100%" },
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <TextField name="nom" label="Nom" value={form.nom} onChange={handleChange} required variant="outlined" />
          <TextField name="prenom" label="Prénom" value={form.prenom} onChange={handleChange} required variant="outlined" />
          <TextField name="email" label="Email" type="email" value={form.email} onChange={handleChange} required variant="outlined" />
          <TextField name="username" label="Username" value={form.username} onChange={handleChange} required variant="outlined" />
          <TextField name="phoneNumber" label="Numéro de téléphone" value={form.phoneNumber} onChange={handleChange} required variant="outlined" />

          <TextField
            name="password"
            label={user ? "Nouveau mot de passe (optionnel)" : "Mot de passe"}
            type="password"
            value={form.password}
            onChange={handleChange}
            required={!user}
            variant="outlined"
            InputProps={{
              startAdornment: <LockIcon color="action" sx={{ mr: 1 }} />,
            }}
          />

          <Box sx={{ mt: 4, display: "flex", justifyContent: "space-between", width: '100%' }}>
            <Button
              type="submit"
              variant="contained"
              color="primary"
              size="large"
              startIcon={<SaveIcon />}
            >
              Enregistrer
            </Button>
            <Button
              type="button"
              variant="outlined"
              onClick={handleCancel}
              startIcon={<CancelIcon />}
              color="secondary"
              size="large"
            >
              Annuler
            </Button>
          </Box>
        </Box>
      </Paper>
    </Container>
  );
}

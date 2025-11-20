import { useState } from "react";
import {
  Container,
  TextField,
  Button,
  Typography,
  Box,
  Alert,
  Paper,
} from "@mui/material";
import SaveIcon from "@mui/icons-material/Save";
import CancelIcon from "@mui/icons-material/Cancel";
import LockIcon from "@mui/icons-material/Lock";

export default function UserForm({ title, user, onSuccess, onCancel }) {
  const [form, setForm] = useState({
    nom: user?.nom || "",
    prenom: user?.prenom || "",
    email: user?.email || "",
    username: user?.username || "",
    password: "",
    phoneNumber: user?.phoneNumber || "",
  });
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError(null);

    const method = user ? "PUT" : "POST";
    const url = user
      ? `http://localhost:8080/user/update/${user.userId}`
      : "http://localhost:8080/user/create";

    const dataToSend = { ...form };
    if (user && !dataToSend.password) {
        delete dataToSend.password;
    }

    fetch(url, {
      method: method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(dataToSend),
    })
      .then((res) => {
        if (res.status === 204) return {}; 
        if (!res.ok) throw new Error("Erreur HTTP lors de l'enregistrement.");
        return res.json();
      })
      .then(() => onSuccess())
      .catch((err) => setError("Erreur : " + err.message));
  };

  return (
    <Container maxWidth="sm">
      <Paper elevation={8} sx={{ p: 4, borderRadius: 3 }}>
        <Typography variant="h4" color="primary" component="h2" sx={{ mb: 4, fontWeight: 700 }}>
          {title}
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }} icon={<LockIcon />}>
            {error}
          </Alert>
        )}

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
              onClick={onCancel}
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
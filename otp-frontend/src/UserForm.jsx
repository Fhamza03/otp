// src/UserForm.jsx
import { useState } from "react";
import {
  Container,
  TextField,
  Button,
  Typography,
  Box,
  Paper, // Alert est retiré d'ici car l'erreur est gérée globalement
} from "@mui/material";
import SaveIcon from "@mui/icons-material/Save";
import CancelIcon from "@mui/icons-material/Cancel";
import LockIcon from "@mui/icons-material/Lock";

export default function UserForm({ title, user, onSuccess, onCancel, onApiError }) { 
    const BACKEND_URL = "/api";
  const [form, setForm] = useState({
    nom: user?.nom || "",
    prenom: user?.prenom || "",
    email: user?.email || "",
    username: user?.username || "",
    password: "",
    phoneNumber: user?.phoneNumber || "",
  });
  // L'état 'error' local n'est plus nécessaire
  // const [error, setError] = useState(null); 

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // setError(null); // Retiré

    const method = user ? "PUT" : "POST";
    const url = user
      ? `${BACKEND_URL}/user/update/${user.userId}`
      : `${BACKEND_URL}/user/create`;

    const dataToSend = { ...form };
    if (user && !dataToSend.password) {
        delete dataToSend.password;
    }

    fetch(url, {
      method: method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(dataToSend),
    })
      .then(async (res) => {
        if (res.status === 204) return {}; 
        
        if (!res.ok) {
            const status = res.status; // Capture du statut
            const errorMessage = `Échec de l'opération (Statut: ${status})`;
            
            const errorBody = await res.json().catch(() => ({ message: errorMessage }));
            // Lance un objet incluant le message ET le statut
            throw { message: errorBody.message || errorMessage, status }; 
        }
        return res.json();
      })
      .then(() => onSuccess())
      .catch((err) => {
          console.error("Erreur SUBMIT:", err);
          // Transmet le message ET le statut à App.jsx
          onApiError(err.message || "Erreur de connexion", err.status || 0); 
      });
  };

  return (
    <Container maxWidth="sm">
      <Paper elevation={8} sx={{ p: 4, borderRadius: 3 }}>
        <Typography variant="h4" color="primary" component="h2" sx={{ mb: 4, fontWeight: 700 }}>
          {title}
        </Typography>

        {/* L'affichage d'erreur local a été retiré, il est géré par le Snackbar global */}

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
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Container, Typography, TextField, Button, Box, Card, Alert } from "@mui/material";

export default function Login() {
  const BACKEND_URL = "/api";
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`${BACKEND_URL}/user/login-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const text = await response.text();

      if (!response.ok) {
        setError(text || "Email ou mot de passe incorrect");
      } else {
        navigate("/otp", { state: { email } });
      }
    } catch (err) {
      setError("Erreur de connexion au serveur");
    }
  };

  return (
    <Container maxWidth="sm">
      <Card sx={{ p: 4, mt: 6, borderRadius: 2, boxShadow: 4 }}>
        <Typography variant="h4" color="primary" sx={{ fontWeight: 700, mb: 3 }}>
          Connexion
        </Typography>
        <Box component="form" onSubmit={handleLogin} sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <TextField label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required fullWidth />
          <TextField label="Mot de passe" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required fullWidth />
          <Button type="submit" variant="contained" color="primary" sx={{ mt: 2 }}>Envoyer OTP</Button>
        </Box>
        {error && <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert>}
      </Card>
    </Container>
  );
}

import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Container, Typography, TextField, Button, Box, Card, Alert } from "@mui/material";

export default function OtpValidation() {
  const BACKEND_URL = "/api";
  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email || "";

  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");

  const handleVerify = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`${BACKEND_URL}/user/verify-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, otp }),
      });

      const message = await response.text();

      if (response.ok) {
        navigate("/users");
      } else {
        setError(message || "OTP incorrect, veuillez réessayer !");
      }
    } catch (err) {
      setError("Erreur de connexion au serveur");
    }
  };

  return (
    <Container maxWidth="sm">
      <Card sx={{ p: 4, mt: 6, borderRadius: 2, boxShadow: 4 }}>
        <Typography variant="h4" color="primary" sx={{ fontWeight: 700, mb: 3 }}>
          Validation OTP
        </Typography>
        <Box component="form" onSubmit={handleVerify} sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <TextField label="Entrez le code OTP" value={otp} onChange={(e) => setOtp(e.target.value)} required fullWidth />
          <Button type="submit" variant="contained" color="primary" sx={{ mt: 2 }}>Valider</Button>
        </Box>
        {error && <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert>}
      </Card>
    </Container>
  );
}

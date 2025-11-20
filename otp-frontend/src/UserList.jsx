// src/UserList.jsx
import { useEffect, useState } from "react";
import {
  Container,
  Typography,
  Button,
  List,
  ListItem,
  ListItemText,
  Card,
  Box,
} from "@mui/material";
import AddIcon from "@mui/icons-material/AddCircleOutline";
import PersonIcon from "@mui/icons-material/Person";

export default function UserList({ onSelect, onAdd, onApiError }) { 
    const BACKEND_URL = "/api";
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch(`${BACKEND_URL}/user/getAll`)
      .then((res) => {
          if (!res.ok) {
              const status = res.status;
              const errorMessage = `Erreur HTTP ${status} lors du chargement.`;
              
              // Tente de lire le body d'erreur, sinon utilise le message par défaut
              return res.json().catch(() => ({ message: errorMessage }))
                        .then(errorBody => { 
                            // Lance un objet incluant le message ET le statut
                            throw { message: errorBody.message || errorMessage, status }; 
                        });
          }
          return res.json();
      })
      .then((data) => setUsers(data))
      .catch((err) => {
          console.error("Erreur GET ALL:", err);
          // Transmet le message ET le statut à App.jsx
          onApiError(err.message || "Erreur de connexion", err.status || 0); 
      });
  }, [onApiError]); // Dépendance ajoutée

  return (
    <Container maxWidth="sm">
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" color="primary" sx={{ fontWeight: 700 }}>
          Liste des Utilisateurs
        </Typography>
        <Button
          variant="contained"
          color="primary"
          onClick={onAdd}
          startIcon={<AddIcon />}
        >
          Nouvel Utilisateur
        </Button>
      </Box>

      <List sx={{ p: 0 }}>
        {users.map((u) => (
          <Card
            key={u.userId}
            onClick={() => onSelect(u)}
            elevation={4}
            sx={{
              mb: 2,
              borderRadius: 2,
              cursor: "pointer",
              transition: "transform 0.3s, box-shadow 0.3s",
              '&:hover': {
                transform: 'translateY(-4px)',
                boxShadow: (theme) => `0 8px 20px 0 ${theme.palette.primary.main}40`,
              },
            }}
          >
            <ListItem sx={{ py: 2 }}>
              <PersonIcon color="primary" sx={{ fontSize: 40, mr: 2 }} />
              <ListItemText
                primary={
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    {u.nom} {u.prenom}
                  </Typography>
                }
                secondary={
                  <Typography variant="body2" color="text.secondary">
                    {u.email} <br />
                    📞 {u.phoneNumber}
                  </Typography>
                }
              />
            </ListItem>
          </Card>
        ))}
      </List>
    </Container>
  );
}
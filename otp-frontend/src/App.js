// src/App.jsx
import { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Container,
  ThemeProvider,
  createTheme,
  CssBaseline,
  Box,
  Snackbar, // Ajouté
  Alert,    // Ajouté
} from "@mui/material";
import UserList from "./UserList";
import UserForm from "./UserForm";
import UserDetails from "./UserDetails";
import PeopleIcon from "@mui/icons-material/People";
import useSnackbar from "./useSnackbar"; // Ajouté
import ServerUnavailable from "./ServerUnavailable"; // Ajouté

const modernTheme = createTheme({
  palette: {
    mode: 'light', 
    primary: {
      main: '#00e676', 
    },
    secondary: {
      main: '#ff3d00', 
    },
    background: {
      default: '#ffffff', 
      paper: '#f5f5f5',   
    },
    text: {
      primary: '#212121', 
      secondary: '#757575', 
    }
  },
  typography: {
    fontFamily: 'Montserrat, sans-serif',
    h6: {
      fontWeight: 600,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          transition: 'transform 0.2s ease-in-out',
          '&:hover': {
            transform: 'scale(1.05)',
          },
        },
      },
    },
    MuiAppBar: {
        styleOverrides: {
            root: {
                backgroundColor: '#ffffff', 
                color: '#212121', 
                borderBottom: '1px solid #e0e0e0', 
            }
        }
    }
  },
});

export default function App() {
  const [selectedUser, setSelectedUser] = useState(null);
  const [mode, setMode] = useState("list");

  const { snackbar, showSnackbar, handleClose } = useSnackbar(); 

  const handleSuccess = () => {
    showSnackbar("Opération réussie !", "success");
    setSelectedUser(null);
    setMode("list");
  };

  const handleCancel = () => {
    setMode("list");
  };

  // Nouvelle fonction pour gérer les erreurs, y compris le statut
  const handleApiError = (message, status) => {
    if (status >= 500 || status === 0) { // 0 pour les erreurs réseau (serveur injoignable)
        setMode("server-unavailable");
    } else {
        showSnackbar(message, "error");
    }
  };

  return (
    <ThemeProvider theme={modernTheme}>
      <CssBaseline />
      <Box sx={{ flexGrow: 1 }}>
        <AppBar position="static" elevation={1}> 
          <Toolbar>
            <PeopleIcon color="primary" sx={{ mr: 2, fontSize: 30 }} />
            <Typography variant="h5" component="div" sx={{ fontWeight: 700 }}>
              Gestion des Utilisateurs
            </Typography>
          </Toolbar>
        </AppBar>

        <Container maxWidth="md" sx={{ mt: 6, pb: 4 }}>
          {mode === "server-unavailable" && (
            <ServerUnavailable onRetry={() => setMode("list")} />
          )}

          {mode !== "server-unavailable" && mode === "list" && (
            <UserList
              onSelect={(user) => {
                setSelectedUser(user);
                setMode("details");
              }}
              onAdd={() => setMode("create")}
              onApiError={handleApiError} // Prop ajoutée
            />
          )}

          {mode !== "server-unavailable" && mode === "create" && (
            <UserForm
              title="Créer un utilisateur"
              onSuccess={handleSuccess}
              onCancel={handleCancel}
              onApiError={handleApiError} // Prop ajoutée
            />
          )}

          {mode !== "server-unavailable" && mode === "details" && selectedUser && (
            <UserDetails
              user={selectedUser}
              onEdit={() => setMode("edit")}
              onBack={() => setMode("list")}
              onApiError={handleApiError} // Prop ajoutée
            />
          )}

          {mode !== "server-unavailable" && mode === "edit" && selectedUser && (
            <UserForm
              title="Modifier l’utilisateur"
              user={selectedUser}
              onSuccess={handleSuccess}
              onCancel={handleCancel}
              onApiError={handleApiError} // Prop ajoutée
            />
          )}
        </Container>
      </Box>
      
      {/* SNACKBAR GLOBAL */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={handleClose}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <Alert
          onClose={handleClose}
          severity={snackbar.severity}
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </ThemeProvider>
  );
}
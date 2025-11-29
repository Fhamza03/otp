import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { ThemeProvider, createTheme, CssBaseline, Box, Snackbar, Alert } from "@mui/material";
import PeopleIcon from "@mui/icons-material/People";
import { AppBar, Toolbar, Typography, Container } from "@mui/material";

import Login from "./pages/Login";
import OtpValidation from "./pages/OtpValidation";
import UserList from "./UserList";
import UserForm from "./UserForm";
import UserDetails from "./UserDetails";
import ServerUnavailable from "./ServerUnavailable";
import useSnackbar from "./useSnackbar";

const modernTheme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#00e676' },
    secondary: { main: '#ff3d00' },
    background: { default: '#ffffff', paper: '#f5f5f5' },
    text: { primary: '#212121', secondary: '#757575' }
  },
  typography: { fontFamily: 'Montserrat, sans-serif', h6: { fontWeight: 600 } },
  components: {
    MuiButton: {
      styleOverrides: {
        root: { transition: 'transform 0.2s ease-in-out', '&:hover': { transform: 'scale(1.05)' } },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: { backgroundColor: '#ffffff', color: '#212121', borderBottom: '1px solid #e0e0e0' }
      }
    }
  },
});

export default function App() {
  const { snackbar, showSnackbar, handleClose } = useSnackbar();

  const handleApiError = (message, status) => {
    if (status >= 500 || status === 0) {
      showSnackbar("Serveur indisponible", "error");
    } else {
      showSnackbar(message, "error");
    }
  };

  return (
    <ThemeProvider theme={modernTheme}>
      <CssBaseline />
      <Router>
        <Box sx={{ flexGrow: 1 }}>
          <AppBar position="static" elevation={1}> 
            <Toolbar>
              <PeopleIcon color="primary" sx={{ mr: 2, fontSize: 30 }} />
              <Typography variant="h5" sx={{ fontWeight: 700 }}>
                Gestion des Utilisateurs
              </Typography>
            </Toolbar>
          </AppBar>

          <Container maxWidth="md" sx={{ mt: 6, pb: 4 }}>
            <Routes>
              <Route path="/" element={<Navigate to="/login" replace />} />
              <Route path="/login" element={<Login />} />
              <Route path="/otp" element={<OtpValidation />} />
              <Route path="/users" element={<UserList onApiError={handleApiError} />} />
              <Route path="/users/create" element={<UserForm title="Créer un utilisateur" onApiError={handleApiError} />} />
              <Route path="/users/:id" element={<UserDetails onApiError={handleApiError} />} />
              <Route path="/users/:id/edit" element={<UserForm title="Modifier l’utilisateur" onApiError={handleApiError} />} />
              <Route path="/server-unavailable" element={<ServerUnavailable />} />
              <Route path="*" element={<Typography>Page introuvable</Typography>} />
            </Routes>
          </Container>
        </Box>

        <Snackbar
          open={snackbar.open}
          autoHideDuration={6000}
          onClose={handleClose}
          anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
        >
          <Alert onClose={handleClose} severity={snackbar.severity} sx={{ width: '100%' }}>
            {snackbar.message}
          </Alert>
        </Snackbar>
      </Router>
    </ThemeProvider>
  );
}

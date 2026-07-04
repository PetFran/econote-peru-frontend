import { AppBar, Toolbar, Typography, Box, Button } from '@mui/material';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const location = useLocation(); // Para saber en qué página estamos

  // Ocultamos el Navbar si estamos dentro del Panel de Administrador (para que el admin tenga toda la pantalla)
  if (location.pathname === '/admin') return null;

  return (
    <AppBar position="sticky" sx={{ backgroundColor: 'rgba(255, 255, 255, 0.9)', backdropFilter: 'blur(10px)', color: '#333', boxShadow: '0px 2px 10px rgba(0,0,0,0.05)' }}>
      <Toolbar sx={{ justifyContent: 'space-between', px: { xs: 2, md: 5 } }}>
        
        {/* LOGO */}
        <Box component={Link} to="/" sx={{ display: 'flex', alignItems: 'center', textDecoration: 'none', color: '#2E7D32' }}>
          <Typography variant="h5" fontWeight="900" letterSpacing={-1}>
            EcoNote Perú
          </Typography>
        </Box>

        {/* ENLACES CENTRALES */}
        <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 3 }}>
          <Button component={Link} to="/" sx={{ color: '#555', fontWeight: 'bold', '&:hover': { color: '#2E7D32' } }}>Inicio</Button>
          <Button component={Link} to="/nosotros" sx={{ color: '#555', fontWeight: 'bold', '&:hover': { color: '#2E7D32' } }}>Nuestro Impacto</Button>
          <Button component={Link} to="/corporativo" sx={{ color: '#555', fontWeight: 'bold', '&:hover': { color: '#2E7D32' } }}>Empresas</Button>
        </Box>

        {/* BOTONES DE ACCIÓN */}
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
          <Button component={Link} to="/admin" variant="text" color="inherit" sx={{ fontSize: '0.8rem', opacity: 0.7 }}>
            Modo Admin
          </Button>
          <Button component={Link} to="/crear" variant="contained" color="success" sx={{ borderRadius: 8, px: 3, fontWeight: 'bold' }}>
            Diseñar Cuaderno
          </Button>
        </Box>

      </Toolbar>
    </AppBar>
  );
}
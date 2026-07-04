import { Box, Typography, Container } from '@mui/material';

// Se calcula una sola vez al cargar el archivo en el navegador, no en cada render
const CURRENT_YEAR = new Date().getFullYear(); 

export default function Footer() {
  return (
    <Box component="footer" sx={{ backgroundColor: '#1b5e20', color: 'white', py: 4, mt: 'auto' }}>
      <Container maxWidth="lg" sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h6" fontWeight="bold">
          EcoNote Perú
        </Typography>
        <Typography variant="body2" sx={{ opacity: 0.8, mt: { xs: 2, md: 0 } }}>
          © {CURRENT_YEAR} EcoNote. Proyecto Universitario de Sistemas. Todos los derechos reservados.
        </Typography>
      </Container>
    </Box>
  );
}
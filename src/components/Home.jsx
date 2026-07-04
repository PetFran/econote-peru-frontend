import { Box, Typography, Button, Container, Paper } from '@mui/material';
import { Link } from 'react-router-dom';
import ViewInArIcon from '@mui/icons-material/ViewInAr';
import EnergySavingsLeafIcon from '@mui/icons-material/EnergySavingsLeaf';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';

export default function Home() {
  return (
    <Box sx={{ backgroundColor: '#fdfdfd', minHeight: 'calc(100vh - 70px)' }}>
      
      {/* HERO SECTION (Banner Principal) */}
      <Box sx={{ 
        background: 'linear-gradient(135deg, #e8f5e9 0%, #c8e6c9 100%)', 
        py: { xs: 6, md: 12 }, // Padding Y adaptable (más pequeño en celular)
        px: { xs: 2, md: 0 },  // Padding X para que el texto no toque los bordes en celular
        borderBottom: '1px solid #b9f6ca' 
      }}>
        <Container maxWidth="lg" sx={{ textAlign: 'center' }}>
          
          <Typography 
            variant="h2" 
            color="#1b5e20" 
            sx={{ 
              fontWeight: 900, 
              mb: 3, 
              letterSpacing: '-1px',
              fontSize: { xs: '2.5rem', sm: '3.5rem', md: '4.5rem' }, // El texto se achica en móviles automáticamente
              lineHeight: 1.2
            }}
          >
            Diseña el cuaderno que <br />
            <span style={{ color: '#2E7D32' }}>cambiará el mundo.</span>
          </Typography>

          <Typography 
            variant="h6" 
            color="#388e3c" 
            sx={{ 
              maxWidth: 600, 
              mx: 'auto', 
              mb: { xs: 4, md: 5 }, 
              fontWeight: 400,
              fontSize: { xs: '1rem', md: '1.25rem' } // Subtítulo dinámico
            }}
          >
            Experimenta nuestro configurador 3D en tiempo real. Elige tus colores, añade tecnología QR y plántalo cuando termines.
          </Typography>

          <Button 
            component={Link} 
            to="/crear" 
            variant="contained" 
            color="success" 
            size="large" 
            startIcon={<ViewInArIcon />}
            sx={{ 
              px: { xs: 3, md: 5 }, 
              py: { xs: 1.5, md: 2 }, 
              borderRadius: 8, 
              fontSize: { xs: '1rem', md: '1.2rem' }, 
              fontWeight: 'bold', 
              boxShadow: '0 8px 16px rgba(46, 125, 50, 0.3)',
              width: { xs: '100%', sm: 'auto' } // En celular el botón ocupa todo el ancho, en PC solo lo necesario
            }}
          >
            Abrir Configurador 3D
          </Button>

        </Container>
      </Box>

      {/* SECCIÓN DE BENEFICIOS */}
      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 10 }, px: { xs: 3, md: 2 } }}>
        
        {/* Aquí está la magia Flexbox: Columna en móvil, Fila en PC */}
        <Box sx={{ 
          display: 'flex', 
          flexDirection: { xs: 'column', md: 'row' }, 
          gap: { xs: 4, md: 6 }, 
          justifyContent: 'space-between' 
        }}>
          
          {/* Tarjeta 1: Visualización 360 */}
          <Paper elevation={0} sx={{ flex: 1, p: { xs: 2, md: 4 }, textAlign: 'center', backgroundColor: 'transparent', transition: 'transform 0.3s', '&:hover': { transform: 'translateY(-8px)' } }}>
            <ViewInArIcon sx={{ fontSize: { xs: 50, md: 65 }, color: '#2E7D32', mb: 2 }} />
            <Typography variant="h6" fontWeight="bold" mb={1}>Visualización 360°</Typography>
            <Typography color="text.secondary">
              No imagines cómo quedará. Rota, haz zoom y mira tu diseño en tiempo real antes de comprarlo.
            </Typography>
          </Paper>

          {/* Tarjeta 2: 100% Ecológico */}
          <Paper elevation={0} sx={{ flex: 1, p: { xs: 2, md: 4 }, textAlign: 'center', backgroundColor: 'transparent', transition: 'transform 0.3s', '&:hover': { transform: 'translateY(-8px)' } }}>
            <EnergySavingsLeafIcon sx={{ fontSize: { xs: 50, md: 65 }, color: '#2E7D32', mb: 2 }} />
            <Typography variant="h6" fontWeight="bold" mb={1}>100% Ecológico</Typography>
            <Typography color="text.secondary">
              Materiales reciclados y tapas de papel semilla. Un producto diseñado para no dejar rastro.
            </Typography>
          </Paper>

          {/* Tarjeta 3: Envío Rápido */}
          <Paper elevation={0} sx={{ flex: 1, p: { xs: 2, md: 4 }, textAlign: 'center', backgroundColor: 'transparent', transition: 'transform 0.3s', '&:hover': { transform: 'translateY(-8px)' } }}>
            <LocalShippingIcon sx={{ fontSize: { xs: 50, md: 65 }, color: '#2E7D32', mb: 2 }} />
            <Typography variant="h6" fontWeight="bold" mb={1}>Envío Rápido</Typography>
            <Typography color="text.secondary">
              Producción optimizada. Recibe tu diseño personalizado en la puerta de tu casa en tiempo récord.
            </Typography>
          </Paper>

        </Box>
      </Container>

    </Box>
  );
}
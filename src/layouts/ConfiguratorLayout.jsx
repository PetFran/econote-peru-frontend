import { Box, Grid, Paper, Typography, CssBaseline } from '@mui/material';
import PanelOpciones from '../components/PanelOpciones';
import VistaPrevia from '../components/VistaPrevia';
import CarritoModal from '../components/CarritoModal';
import SeguimientoPedido from '../components/SeguimientoPedido';

export default function ConfiguratorLayout() {
  return (
    <Box sx={{ flexGrow: 1, height: '100vh', backgroundColor: '#F5F5F5', p: { xs: 1, md: 3 } }}>
      {/* Esto limpia los márgenes por defecto del navegador */}
      <CssBaseline /> 
      
      <Grid container spacing={3} sx={{ height: '100%' }}>
        
        {/* PANEL DE OPCIONES (40%) */}
        <Grid item xs={12} md={4.8}>
          <Paper elevation={3} sx={{ height: '100%', p: 3, overflowY: 'auto', borderRadius: 2 }}>
            <Typography variant="h5" sx={{ color: '#2E7D32', fontWeight: 'bold', mb: 1 }}>
                Personaliza tu EcoNote
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                Diseña tu cuaderno inteligente paso a paso.
            </Typography>
            
            <PanelOpciones />
            
            {/* AGREGAMOS LA LÍNEA DE TIEMPO AQUÍ */}
            <SeguimientoPedido /> 
          </Paper>
        </Grid>

        {/* VISTA PREVIA INTERACTIVA (60%) */}
        <Grid item xs={12} md={7.2}>
          <Box sx={{ 
            height: '100%', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            backgroundColor: '#FFFFFF',
            borderRadius: 2,
            boxShadow: 1,
            overflow: 'hidden'
          }}>
             {/* Insertamos el componente del cuaderno */}
             <VistaPrevia />
          </Box>
        </Grid>

      </Grid>
      {/* AGREGAR EL MODAL AL FINAL DEL BOX */}
      <CarritoModal />
    </Box>
  );
}
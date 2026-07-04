import { Box, Typography, Grid, Paper, Container } from '@mui/material';
import EnergySavingsLeafIcon from '@mui/icons-material/EnergySavingsLeaf';
import RecyclingIcon from '@mui/icons-material/Recycling';
import LocalFloristIcon from '@mui/icons-material/LocalFlorist';

export default function Nosotros() {
  return (
    <Box sx={{ backgroundColor: '#f9fbf9', minHeight: 'calc(100vh - 70px)', py: 8 }}>
      <Container maxWidth="lg">
        
        {/* Cabecera de la página */}
        <Box sx={{ textAlign: 'center', mb: 8 }}>
          <Typography variant="h3" fontWeight="bold" color="#2E7D32" gutterBottom>
            Más que un cuaderno, una semilla.
          </Typography>
          <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 700, margin: '0 auto' }}>
            En EcoNote Perú, creemos en un ciclo de vida circular. Cada producto que fabricamos está diseñado para volver a la tierra y generar nueva vida, reduciendo la huella de carbono de tus apuntes diarios.
          </Typography>
        </Box>

        {/* Grid de 3 columnas para explicar el proceso */}
        <Grid container spacing={4}>
          
          {/* Tarjeta 1 */}
          <Grid item xs={12} md={4}>
            <Paper elevation={0} sx={{ p: 4, textAlign: 'center', height: '100%', borderRadius: 4, border: '1px solid #e0e0e0', transition: 'transform 0.3s', '&:hover': { transform: 'translateY(-10px)', boxShadow: 3 } }}>
              <RecyclingIcon sx={{ fontSize: 60, color: '#1565C0', mb: 2 }} />
              <Typography variant="h5" fontWeight="bold" mb={2}>Materiales Reciclados</Typography>
              <Typography color="text.secondary">
                Nuestras hojas interiores están hechas de bagazo de caña de azúcar y papel post-consumo. Evitamos la tala de árboles y reducimos el uso de agua en un 50% durante nuestra producción.
              </Typography>
            </Paper>
          </Grid>

          {/* Tarjeta 2 */}
          <Grid item xs={12} md={4}>
            <Paper elevation={0} sx={{ p: 4, textAlign: 'center', height: '100%', borderRadius: 4, border: '1px solid #e0e0e0', transition: 'transform 0.3s', '&:hover': { transform: 'translateY(-10px)', boxShadow: 3 } }}>
              <EnergySavingsLeafIcon sx={{ fontSize: 60, color: '#2E7D32', mb: 2 }} />
              <Typography variant="h5" fontWeight="bold" mb={2}>Tapas Plantables</Typography>
              <Typography color="text.secondary">
                El secreto está en la portada. Nuestras tapas de categoría premium están fabricadas con papel semilla. Cuando termines de usar el cuaderno, no lo botes. ¡Entiérralo!
              </Typography>
            </Paper>
          </Grid>

          {/* Tarjeta 3 */}
          <Grid item xs={12} md={4}>
            <Paper elevation={0} sx={{ p: 4, textAlign: 'center', height: '100%', borderRadius: 4, border: '1px solid #e0e0e0', transition: 'transform 0.3s', '&:hover': { transform: 'translateY(-10px)', boxShadow: 3 } }}>
              <LocalFloristIcon sx={{ fontSize: 60, color: '#FF8C00', mb: 2 }} />
              <Typography variant="h5" fontWeight="bold" mb={2}>Germina Vida</Typography>
              <Typography color="text.secondary">
                Con un poco de agua, luz solar y paciencia, la tapa de tu cuaderno EcoNote brotará en hermosas flores silvestres, tomates cherry o manzanilla, dependiendo de la edición que elijas.
              </Typography>
            </Paper>
          </Grid>

        </Grid>

      </Container>
    </Box>
  );
}
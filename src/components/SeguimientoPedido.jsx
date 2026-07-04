import { Box, Typography, Stepper, Step, StepLabel, Paper, LinearProgress } from '@mui/material';
import LocalMallIcon from '@mui/icons-material/LocalMall';
import AssignmentTurnedInIcon from '@mui/icons-material/AssignmentTurnedIn';
import PrecisionManufacturingIcon from '@mui/icons-material/PrecisionManufacturing';
import HighQualityIcon from '@mui/icons-material/HighQuality';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import HomeIcon from "@mui/icons-material/Home";

const pasos = [
  { label: 'Pedido recibido', icon: LocalMallIcon },
  { label: 'Diseño validado', icon: AssignmentTurnedInIcon },
  { label: 'En producción', icon: PrecisionManufacturingIcon },
  { label: 'Control de calidad', icon: HighQualityIcon },
  { label: 'Enviado', icon: LocalShippingIcon },
  { label: 'Entregado', icon: HomeIcon },
];

export default function SeguimientoPedido() {
  // Simulamos que el pedido va en el paso 2: "En producción" (el conteo empieza en 0)
  const pasoActual = 2; 
  const porcentajeProgreso = ((pasoActual) / (pasos.length - 1)) * 100;

  return (
    <Paper elevation={2} sx={{ p: 4, mt: 4, borderRadius: 3, backgroundColor: '#FFFFFF' }}>
      <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#2E7D32', mb: 1 }}>
        Seguimiento en Tiempo Real
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Código de seguimiento temporal: <strong style={{ color: '#424242' }}>PED-2026-8841</strong>
      </Typography>

      {/* Barra de progreso sutil */}
      <Box sx={{ width: '100%', mb: 4 }}>
        <LinearProgress 
          variant="determinate" 
          value={porcentajeProgreso} 
          color="success" 
          sx={{ height: 8, borderRadius: 5 }} 
        />
      </Box>

      {/* Línea de tiempo interactiva */}
      <Stepper activeStep={pasoActual} alternativeLabel>
        {pasos.map((paso, index) => {
          const IconoComponente = paso.icon;
          return (
            <Step key={paso.label}>
              <StepLabel
                StepIconComponent={() => (
                  <Box sx={{
                    color: index <= pasoActual ? '#2E7D32' : '#bdbdbd',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transform: index === pasoActual ? 'scale(1.2)' : 'scale(1)',
                    transition: 'transform 0.3s ease'
                  }}>
                    <IconoComponente sx={{ fontSize: 28 }} />
                  </Box>
                )}
              >
                <Typography variant="body2" sx={{ 
                  fontWeight: index === pasoActual ? 'bold' : 'normal',
                  color: index === pasoActual ? '#2E7D32' : 'text.secondary',
                  fontSize: '0.8rem'
                }}>
                  {paso.label}
                </Typography>
              </StepLabel>
            </Step>
          );
        })}
      </Stepper>
    </Paper>
  );
}
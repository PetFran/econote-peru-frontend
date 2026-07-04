import { Dialog, DialogTitle, DialogContent, DialogActions, Button, Typography, Box } from '@mui/material';
import { useConfiguratorStore } from '../store/useConfiguratorStore';

export default function CarritoModal() {
  const { modalAbierto, setModalAbierto, codigoPedidoGenerado } = useConfiguratorStore();

  const handleCerrar = () => {
    setModalAbierto(false);
  };

  return (
    <Dialog open={modalAbierto} onClose={handleCerrar} maxWidth="xs" fullWidth>
      <DialogTitle sx={{ textAlign: 'center', fontWeight: 'bold', color: '#2E7D32', pt: 3 }}>
        🎉 ¡Pedido Confirmado!
      </DialogTitle>
      
      <DialogContent sx={{ textAlign: 'center', pb: 1 }}>
        <Typography variant="body1" mb={2}>
          Tu cuaderno EcoNote ha sido guardado en la base de datos exitosamente.
        </Typography>
        
        <Box sx={{ backgroundColor: '#f5f5f5', p: 2, borderRadius: 2, border: '1px dashed #ccc' }}>
          <Typography variant="caption" color="text.secondary" display="block">
            Código de Seguimiento:
          </Typography>
          <Typography variant="h5" fontWeight="bold" color="primary" sx={{ letterSpacing: 1, mt: 0.5 }}>
            {codigoPedidoGenerado || 'ECO-PROCESANDO'}
          </Typography>
        </Box>
        
        <Typography variant="body2" color="text.secondary" mt={2}>
          Guarda este código para consultar el estado de tu pedido más adelante.
        </Typography>
      </DialogContent>

      <DialogActions sx={{ justifyContent: 'center', pb: 3 }}>
        <Button variant="contained" color="success" onClick={handleCerrar} sx={{ px: 4, fontWeight: 'bold' }}>
          Aceptar y Continuar
        </Button>
      </DialogActions>
    </Dialog>
  );
}
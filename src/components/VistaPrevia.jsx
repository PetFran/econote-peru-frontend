import { Box, Typography } from '@mui/material';
import { motion } from 'framer-motion';
import { useConfiguratorStore } from '../store/useConfiguratorStore';
import QrCode2Icon from '@mui/icons-material/QrCode2';

export default function VistaPrevia() {
  const { titulo, subtitulo, colorFondo, hojas, anillado, incluyeQR, tamano } = useConfiguratorStore();

  // Lógica visual: El grosor del borde izquierdo simula la cantidad de hojas
  const grosorLomo = hojas === 80 ? '12px' : hojas === 100 ? '16px' : hojas === 120 ? '20px' : '30px';
  
  // Lógica visual: Color del anillado
  const colorLomo = anillado === 'Negro' ? '#1a1a1a' : anillado === 'Blanco' ? '#f5f5f5' : '#0d47a1';

  // Lógica visual: Altura simulada según tamaño
  const alturaCuaderno = tamano === 'A4' ? '450px' : '380px';

  return (
    <Box sx={{ width: '100%', height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', perspective: '1200px' }}>
      
      <motion.div
        initial={{ rotateY: -15, rotateX: 5 }}
        animate={{ 
          backgroundColor: colorFondo,
          borderLeftWidth: grosorLomo,
          borderLeftColor: colorLomo,
          height: alturaCuaderno
        }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        style={{
          width: '320px',
          borderLeftStyle: 'solid',
          borderRadius: '4px 18px 18px 4px',
          boxShadow: '15px 15px 40px rgba(0,0,0,0.25), inset 5px 0px 15px rgba(255,255,255,0.2)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '30px',
          position: 'relative'
        }}
      >
        {/* Textos de la portada */}
        <Box sx={{ textAlign: 'center', width: '100%' }}>
          <Typography 
            variant="h4" 
            sx={{ color: '#FFFFFF', fontWeight: '900', textShadow: '2px 2px 4px rgba(0,0,0,0.3)', wordWrap: 'break-word' }}
          >
            {titulo || 'EcoNote'}
          </Typography>
          
          {subtitulo && (
            <Typography 
              variant="subtitle1" 
              sx={{ color: 'rgba(255,255,255,0.9)', mt: 1, fontWeight: '500', fontStyle: 'italic', letterSpacing: 1 }}
            >
              {subtitulo}
            </Typography>
          )}
        </Box>

        {/* Simulación del QR en la esquina inferior */}
        {incluyeQR && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            style={{
              position: 'absolute',
              bottom: '20px',
              right: '20px',
              backgroundColor: '#fff',
              padding: '5px',
              borderRadius: '8px',
              boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center'
            }}
          >
            <QrCode2Icon sx={{ fontSize: 40, color: '#333' }} />
            <Typography variant="caption" sx={{ fontSize: '0.6rem', color: '#666', fontWeight: 'bold' }}>
              SMART
            </Typography>
          </motion.div>
        )}
      </motion.div>

    </Box>
  );
}
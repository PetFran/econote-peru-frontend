import { useState } from 'react';
import { Box, Paper, Typography, Button, Tabs, Tab, CssBaseline, TextField, Grid, Slider } from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';
import CuadernoCanvas from './CuadernoCanvas';
import { useConfiguratorStore, PLANTILLAS_UNIVERSITARIAS } from '../store/useConfiguratorStore';
import CarritoModal from './CarritoModal'; 

export default function EcoNoteConfigurator({ onIrAdmin }) {
  const [tabActiva, setTabActiva] = useState(0);
  
  // Extraemos TODO del estado global (Incluyendo vistaAbierta que faltaba)
  const { 
    titulo, setTitulo, subtitulo, setSubtitulo, 
    colorFondo, setColorFondo, anillado, setAnillado, 
    tamano, setTamano, tapa, setTapa, precio, agregarAlCarrito,
    hojas, hojasLimite, setHojasLimite, hojasRayadas, hojasCuadriculadas, hojasBlancas, actualizarDistribucion, impactoEco,
    aplicarPlantilla, plantillaActiva, nombreEstudiante, setNombreEstudiante,
    carreraEstudiante, setCarreraEstudiante,
    codigoUniversitario, setCodigoUniversitario, imagenPortada, setImagenPortada, imagenContraportada, setImagenContraportada, 
    vistaAbierta, setVistaAbierta, incluyeQR, resetConfigurador, escalaFoto, setEscalaFoto, offsetXFoto, setOffsetXFoto, offsetYFoto, setOffsetYFoto
  } = useConfiguratorStore();

  // Manejadores de subida
  const handleSubirPortada = (e) => {
    const file = e.target.files[0];
    if (file) setImagenPortada(URL.createObjectURL(file));
  };

  const handleSubirContraportada = (e) => {
    const file = e.target.files[0];
    if (file) setImagenContraportada(URL.createObjectURL(file));
  };

  // --- NUEVA LÓGICA DE EXPORTACIÓN DUAL AVANZADA (FUNCIONALIDAD 5) ---
  const [exportando, setExportando] = useState(false);

  const handleExportarPNG = async () => {
    const canvas = document.querySelector('canvas');
    if (!canvas || exportando) return;
    setExportando(true);

    try {
      // 1. Si el cuaderno está abierto, lo cerramos temporalmente para la foto
      const estabaAbierto = useConfiguratorStore.getState().vistaAbierta;
      if (estabaAbierto) {
        useConfiguratorStore.setState({ vistaAbierta: false });
        await new Promise(res => setTimeout(res, 400)); // Esperamos a que la animación de cerrar termine
      }

      // 2. Capturamos la Portada
      const dataFrente = canvas.toDataURL('image/png', 1.0);

      // 3. Encendemos la rotación trasera en ThreeJS y le damos 150ms para renderizar
      useConfiguratorStore.setState({ resetRotationTrigger: true });
      await new Promise(res => setTimeout(res, 150)); 

      // 4. Capturamos la Contraportada
      const dataAtras = canvas.toDataURL('image/png', 1.0);

      // 5. Apagamos la rotación para regresar a la normalidad
      useConfiguratorStore.setState({ resetRotationTrigger: false });

      // 6. Fusionar imágenes
      const imgFrente = new Image(); imgFrente.src = dataFrente;
      const imgAtras = new Image(); imgAtras.src = dataAtras;

      await Promise.all([
        new Promise(res => imgFrente.onload = res),
        new Promise(res => imgAtras.onload = res)
      ]);

      const canvasFinal = document.createElement('canvas');
      canvasFinal.width = imgFrente.width;
      canvasFinal.height = imgFrente.height * 2; 
      const ctx = canvasFinal.getContext('2d');

      ctx.fillStyle = '#ffffff'; 
      ctx.fillRect(0, 0, canvasFinal.width, canvasFinal.height);
      ctx.drawImage(imgFrente, 0, 0); 
      ctx.drawImage(imgAtras, 0, imgFrente.height); 

      const link = document.createElement('a');
      link.download = `EcoNote_Plano_${tamano}.png`;
      link.href = canvasFinal.toDataURL('image/png', 1.0);
      link.click();

      // Si estaba abierto, lo volvemos a abrir automáticamente
      if (estabaAbierto) useConfiguratorStore.setState({ vistaAbierta: true });

    } catch (err) { 
      console.error("Error exportando", err); 
    } finally { 
      setExportando(false); 
    }
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 68px)', backgroundColor: '#f0f2f5', overflow: 'hidden' }}>
      <CssBaseline />
      
      {/* ÁREA PRINCIPAL: Flexbox 3 Columnas (Soluciona la vista en Laptops) */}
      <Box sx={{ display: 'flex', flexGrow: 1, overflow: 'hidden' }}>

        {/* COLUMNA 1: SIDEBAR IZQUIERDO */}
        <Paper elevation={1} sx={{ width: 330, zIndex: 5, display: 'flex', flexDirection: 'column', borderRadius: 0, borderRight: '1px solid #e0e0e0', flexShrink: 0 }}>
          <Tabs value={tabActiva} onChange={(e, val) => setTabActiva(val)} variant="scrollable" scrollButtons="auto" sx={{ borderBottom: '1px solid #e0e0e0' }}>
            <Tab label="Portada" />
            <Tab label="Interior" />
            <Tab label="Acabados" />
            <Tab label="Extras" />
          </Tabs>
          
          <Box sx={{ p: 2, flexGrow: 1, overflowY: 'auto', '&::-webkit-scrollbar': {width: '6px'}, '&::-webkit-scrollbar-thumb': {backgroundColor: '#ccc', borderRadius: '3px'} }}>
            <AnimatePresence mode="wait">
              <motion.div key={tabActiva} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}>
                
                {/* PESTAÑA 0: PORTADA */}
                {tabActiva === 0 && (
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                    {/* PLANTILLAS */}
                    <Box>
                      <Typography variant="caption" fontWeight="bold" color="#2E7D32" mb={1} display="block">📚 Plantillas Universitarias:</Typography>
                      <Grid container spacing={1}>
                        {PLANTILLAS_UNIVERSITARIAS.map((plan) => (
                          <Grid item xs={6} key={plan.id}>
                            <Paper elevation={0} onClick={() => aplicarPlantilla(plan)} sx={{ p: 1, textAlign: 'center', cursor: 'pointer', borderRadius: 2, border: '2px solid transparent', borderColor: plantillaActiva === plan.id ? plan.color : '#eee', backgroundColor: plantillaActiva === plan.id ? '#f0f8ff' : '#fff', '&:hover': { borderColor: plan.color }, transition: 'all 0.15s' }}>
                              <Typography variant="h6" mb={0}>{plan.icono}</Typography>
                              <Typography variant="caption" display="block" fontWeight="bold" sx={{ fontSize: '0.7rem' }}>{plan.nombre}</Typography>
                            </Paper>
                          </Grid>
                        ))}
                      </Grid>
                    </Box>

                    {/* FOTOS */}
                    <Paper variant="outlined" sx={{ p: 1.5, borderRadius: 2, backgroundColor: '#eaeaf6', borderColor: '#d0d7e5' }}>
                      <Typography variant="caption" fontWeight="bold" mb={1.5} display="block" color="#283593">🖼️ Subir Fotos Full-Print:</Typography>
                      <Grid container spacing={1}>
                        <Grid item xs={6}>
                          <Button variant="contained" component="label" size="small" fullWidth sx={{ backgroundColor: '#3f51b5', textTransform: 'none', fontSize: '0.7rem' }}>
                            {imagenPortada ? 'Portada ✅' : 'Subir Portada'}
                            <input type="file" hidden accept="image/*" onChange={handleSubirPortada} />
                          </Button>
                        </Grid>
                        <Grid item xs={6}>
                          <Button variant="contained" component="label" size="small" fullWidth sx={{ backgroundColor: '#3f51b5', textTransform: 'none', fontSize: '0.7rem' }}>
                            {imagenContraportada ? 'Trasera ✅' : 'Subir Trasera'}
                            <input type="file" hidden accept="image/*" onChange={handleSubirContraportada} />
                          </Button>
                        </Grid>
                      </Grid>
                      {/* --- CONTROLES DE AJUSTE DE IMAGEN (Solo aparecen si hay una foto subida) --- */}
                      {(imagenPortada || imagenContraportada) && (
                        <Box sx={{ mt: 2, p: 2, bgcolor: '#f5f5f5', borderRadius: 2, border: '1px dashed #ccc' }}>
                          <Typography variant="caption" fontWeight="bold" color="primary">
                            🛠️ Ajuste de Fotografía
                          </Typography>
                          
                          <Box sx={{ mt: 1 }}>
                            <Typography variant="caption" display="block">Zoom: {Math.round(escalaFoto * 100)}%</Typography>
                            <Slider 
                              value={escalaFoto} 
                              min={0.1} max={2} step={0.05} // Permite reducir al 50% o ampliar al 300%
                              onChange={(e, val) => setEscalaFoto(val)} 
                              size="small" color="primary"
                            />

                            <Typography variant="caption" display="block">Mover Horizontal (X)</Typography>
                            <Slider 
                              value={offsetXFoto} 
                              min={-4.5} max={4.5} step={0.01} 
                              onChange={(e, val) => setOffsetXFoto(val)} 
                              size="small" color="secondary"
                            />

                            <Typography variant="caption" display="block">Mover Vertical (Y)</Typography>
                            <Slider 
                              value={offsetYFoto} 
                              min={-4.5} max={4.5} step={0.01} 
                              onChange={(e, val) => setOffsetYFoto(val)} 
                              size="small" color="secondary"
                            />
                          </Box>

                          {/* NUEVO BOTÓN: ELIMINAR FOTOS */}
                          <Button 
                            variant="outlined" 
                            color="error" 
                            size="small" 
                            fullWidth 
                            sx={{ mt: 2, textTransform: 'none', fontWeight: 'bold' }}
                            onClick={() => {
                              setImagenPortada(null);
                              setImagenContraportada(null);
                            }}
                          >
                            🗑️ Eliminar Fotos
                          </Button>

                        </Box>
                      )}
                    </Paper>

                    {/* TEXTOS */}
                    <Paper variant="outlined" sx={{ p: 1.5, borderRadius: 2, backgroundColor: '#fafafa' }}>
                      <Typography variant="caption" fontWeight="bold" mb={1} display="block" color="text.secondary">Ajuste de Títulos:</Typography>
                      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                         <TextField label="Título Principal" variant="outlined" size="small" value={titulo} onChange={(e) => setTitulo(e.target.value)} fullWidth inputProps={{style: {fontSize: '0.8rem'}}} />
                         <TextField label="Subtítulo" variant="outlined" size="small" value={subtitulo} onChange={(e) => setSubtitulo(e.target.value)} fullWidth inputProps={{style: {fontSize: '0.8rem'}}} />
                      </Box>
                    </Paper>

                    {/* GRABADO */}
                    <Paper variant="outlined" sx={{ p: 1.5, borderRadius: 2, backgroundColor: '#fafafa' }}>
                      <Typography variant="caption" fontWeight="bold" mb={1} display="block" color="#2E7D32">✒️ Grabado Personalizado:</Typography>
                      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                         <TextField label="Nombre Completo" variant="outlined" size="small" value={nombreEstudiante} onChange={(e) => setNombreEstudiante(e.target.value)} fullWidth inputProps={{style: {fontSize: '0.8rem'}}} />
                         <Grid container spacing={1}>
                          <Grid item xs={7}><TextField label="Carrera" variant="outlined" size="small" value={carreraEstudiante} onChange={(e) => setCarreraEstudiante(e.target.value)} fullWidth inputProps={{style: {fontSize: '0.8rem'}}} /></Grid>
                          <Grid item xs={5}><TextField label="Código" variant="outlined" size="small" value={codigoUniversitario} onChange={(e) => setCodigoUniversitario(e.target.value)} fullWidth inputProps={{style: {fontSize: '0.8rem'}}} /></Grid>
                         </Grid>
                      </Box>
                    </Paper>

                    {/* COLORES */}
                    <Box sx={{ px: 1 }}>
                      <Typography variant="caption" fontWeight="bold" mb={1} display="block">Color Base Portada:</Typography>
                      <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', justifyContent: 'center' }}>
                        {['#FF8C00', '#2E7D32', '#1565C0', '#C62828', '#4A148C', '#212121', '#0D47A1'].map((color) => (
                          <Box key={color} onClick={() => { setColorFondo(color); useConfiguratorStore.setState({ plantillaActiva: null }); }} sx={{ width: 28, height: 28, borderRadius: '50%', backgroundColor: color, cursor: 'pointer', border: colorFondo === color ? '3px solid black' : '1px solid #ccc', transform: colorFondo === color ? 'scale(1.1)' : 'scale(1)', transition: 'all 0.15s' }} />
                        ))}
                      </Box>
                    </Box>
                  </Box>
                )}

                {/* PESTAÑA 1: INTERIOR */}
                {tabActiva === 1 && (
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                    <Paper elevation={0} sx={{ p: 1.5, borderRadius: 2, backgroundColor: '#e3f2fd', border: '1px solid #bbdefb', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Box>
                        <Typography variant="subtitle2" fontWeight="bold" color="#1565c0">📖 Apertura 3D</Typography>
                      </Box>
                      <Button variant="contained" size="small" color={vistaAbierta ? "error" : "primary"} onClick={() => setVistaAbierta(!vistaAbierta)} sx={{ fontWeight: 'bold', fontSize:'0.7rem' }}>
                        {vistaAbierta ? "Cerrar" : "Abrir"}
                      </Button>
                    </Paper>

                    <Box sx={{textAlign: 'center'}}>
                      <Typography variant="caption" fontWeight="bold" mb={1} display="block">Tamaño:</Typography>
                      <Button variant={tamano === 'A4' ? 'contained' : 'outlined'} color="success" size="small" onClick={() => setTamano('A4')} sx={{ mr: 1, textTransform: 'none' }}>A4 Grande</Button>
                      <Button variant={tamano === 'A5' ? 'contained' : 'outlined'} color="success" size="small" onClick={() => setTamano('A5')} sx={{ textTransform: 'none' }}>A5 Ejecutivo</Button>
                    </Box>

                    <Box sx={{textAlign: 'center'}}>
                      <Typography variant="caption" fontWeight="bold" mb={1} display="block">Capacidad Total:</Typography>
                      {[80, 100, 120, 200].map((cant) => (
                        <Button key={cant} variant={hojasLimite === cant ? 'contained' : 'outlined'} color="success" size="small" onClick={() => setHojasLimite(cant)} sx={{ mx: 0.5, mb:1, textTransform: 'none', fontSize: '0.7rem', minWidth: 60 }}>{cant} h.</Button>
                      ))}
                    </Box>
                    
                    <Paper variant="outlined" sx={{ p: 1.5, borderRadius: 2, backgroundColor: '#fafafa' }}>
                      <Typography variant="caption" fontWeight="bold" color="#2E7D32" mb={1} display="block">Secciones Híbridas (Suma: {hojasRayadas+hojasCuadriculadas+hojasBlancas}/{hojasLimite})</Typography>
                      {[ {lab: 'Rayadas', val: hojasRayadas, tipo: 'hojasRayadas', col: '#2E7D32'}, {lab: 'Cuadriculadas', val: hojasCuadriculadas, tipo: 'hojasCuadriculadas', col: '#1565C0'}, {lab: 'Blancas', val: hojasBlancas, tipo: 'hojasBlancas', col: '#FF8C00'}].map(item => (
                        <Box key={item.tipo} mb={1}>
                          <Box sx={{display:'flex', justifyContent:'space-between'}}><Typography variant="caption" sx={{fontSize:'0.7rem'}}>{item.lab}: {item.val}h.</Typography></Box>
                          <Box sx={{ width: '100%', height: 4, backgroundColor: '#eee', borderRadius: 2, overflow: 'hidden' }}><Box sx={{ width: `${(item.val / hojasLimite) * 100}%`, height: '100%', backgroundColor: item.col, transition: 'width 0.2s' }} /></Box>
                          <Box sx={{ display: 'flex', gap: 0.5, mt: 0.5 }}>
                            <Button size="small" variant="outlined" onClick={() => actualizarDistribucion(item.tipo, item.val - 10)} sx={{minWidth: 30, py:0, fontSize:'0.7rem'}}>-10</Button>
                            <Button size="small" variant="outlined" onClick={() => actualizarDistribucion(item.tipo, item.val + 10)} sx={{minWidth: 30, py:0, fontSize:'0.7rem'}}>+10</Button>
                          </Box>
                        </Box>
                      ))}
                    </Paper>

                    <Paper elevation={0} sx={{ p: 1.5, borderRadius: 2, backgroundColor: '#e8f5e9', border: '1px solid #c8e6c9', textAlign: 'center' }}>
                      <Typography variant="caption" fontWeight="bold" color="#1b5e20">🌱 Impacto Eco Real:</Typography>
                      <Typography variant="body2" color="#2e7d32" sx={{fontSize:'0.75rem'}}>Hojas Recicladas Salvadas: <strong>{impactoEco.papelSalvadoGr} gr.</strong></Typography>
                    </Paper>
                  </Box>
                )}

                {/* PESTAÑA 2: ACABADOS (Restaurada íntegramente) */}
                {tabActiva === 2 && (
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                    <Box>
                      <Typography variant="subtitle2" fontWeight="bold" mb={1}>Tipo de Pasta (Tapa):</Typography>
                      <Button variant={tapa === 'Plantable' ? 'contained' : 'outlined'} color="success" onClick={() => setTapa('Plantable')} sx={{ mr: 1, mb: 1 }}>Ecológica Plantable (+ S/ 5.00)</Button>
                      <Button variant={tapa === 'Cartón Reciclado' ? 'contained' : 'outlined'} color="success" onClick={() => setTapa('Cartón Reciclado')} sx={{ mb: 1 }}>Cartón Reciclado (Base)</Button>
                    </Box>

                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                      <Typography variant="subtitle2" fontWeight="bold">Color del Anillado:</Typography>
                      <Box sx={{ display: 'flex', gap: 1.5 }}>
                        {[{nom: 'Negro', hex: '#212121'}, {nom: 'Plata', hex: '#B0BEC5'}, {nom: 'Dorado', hex: '#D4AF37'}].map((ani) => (
                          <Button key={ani.hex} variant="contained" onClick={() => setAnillado(ani.hex)} sx={{ backgroundColor: ani.hex, color: ani.nom === 'Plata' ? 'black' : 'white', '&:hover': { backgroundColor: ani.hex }, border: anillado === ani.hex ? '2px solid #2E7D32' : 'none' }}>{ani.nom}</Button>
                        ))}
                      </Box>
                    </Box>
                  </Box>
                )}

                {/* PESTAÑA 3: EXTRAS (Restaurada íntegramente) */}
                {tabActiva === 3 && (
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                    <Typography variant="subtitle2" fontWeight="bold">Adicionales Tecnológicos:</Typography>
                    <Paper variant="outlined" sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderColor: '#2E7D32', backgroundColor: '#E8F5E9' }}>
                      <Box>
                        <Typography variant="body1" fontWeight="bold" color="#2E7D32">QR Inteligente Decorativo</Typography>
                        <Typography variant="caption" color="text.secondary">Vincula tu cuaderno a la nube (+ S/ 1.00)</Typography>
                      </Box>
                      <Button variant="contained" color={useConfiguratorStore.getState().incluyeQR ? "error" : "success"} onClick={() => useConfiguratorStore.getState().toggleQR()}>
                        {useConfiguratorStore.getState().incluyeQR ? "Quitar" : "Agregar"}
                      </Button>
                    </Paper>
                  </Box>
                )}

              </motion.div>
            </AnimatePresence>
          </Box>
        </Paper>

        {/* COLUMNA 2: ÁREA CENTRAL (Render 3D) */}
        <Box sx={{ flex: 1, backgroundColor: '#e3e6e8', position: 'relative' }}>
          <CuadernoCanvas />
        </Box>

        {/* COLUMNA 3: SIDEBAR DERECHO (Resumen) */}
        <Box sx={{ width: 300, borderLeft: '1px solid #e0e0e0', backgroundColor: '#fff', flexShrink: 0 }}>
          <Box sx={{ p: 3, display: 'flex', flexDirection: 'column', height: '100%' }}>
            <Typography variant="h6" fontWeight="bold" mb={2} sx={{ borderBottom: '1px solid #eee', pb: 1 }}>Detalle del Diseño</Typography>
            
            <Box sx={{ flexGrow: 1, overflowY: 'auto' }}>
              <Grid container spacing={1} sx={{fontSize: '0.85rem'}}>
                <Grid item xs={8}>Cuaderno {tamano} EcoNote</Grid> <Grid item xs={4} sx={{textAlign: 'right'}}>S/ 15.00</Grid>
                <Grid item xs={12} sx={{color: 'text.secondary', pl:1}}>- {hojas} Hojas Híbridas</Grid>
                <Grid item xs={8}>Tapa {tapa}</Grid> <Grid item xs={4} sx={{textAlign: 'right'}}>{tapa === 'Plantable' ? '+ S/ 5.00' : 'Incluido'}</Grid>
                <Grid item xs={8}>Sello Grabado Laser</Grid> <Grid item xs={4} sx={{textAlign: 'right'}}>Incluido</Grid>
                {incluyeQR && <><Grid item xs={8}>QR Inteligente</Grid> <Grid item xs={4} sx={{textAlign: 'right'}}>+ S/ 1.00</Grid></>}
              </Grid>
              
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 3, pt: 2, borderTop: '2px dashed #ccc' }}>
                <Typography variant="subtitle1" fontWeight="bold">Total</Typography>
                <Typography variant="subtitle1" color="#2E7D32" fontWeight="bold">S/ {precio.toFixed(2)}</Typography>
              </Box>
            </Box>

            <Box sx={{ mt: 'auto', display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              <Button variant="contained" color="success" fullWidth size="large" onClick={agregarAlCarrito} sx={{ py: 1.5, fontWeight: 'bold' }}>
                Agregar al Carrito
              </Button>
              {/* BOTÓN DE EXPORTACIÓN */}
              <Button variant="outlined" color="primary" fullWidth onClick={handleExportarPNG} disabled={exportando} sx={{ py: 1, borderStyle: 'dashed', textTransform: 'none' }}>
                {exportando ? '📸 Generando Plano...' : '📸 Descargar Plano'}
              </Button>

              {/* NUEVO: BOTÓN DE REINICIAR MANUALMENTE */}
              <Button 
                variant="text" 
                color="error" 
                fullWidth 
                onClick={resetConfigurador} 
                sx={{ textTransform: 'none', fontWeight: 'bold', mt: 1 }}
              >
                🗑️ Reiniciar Diseño
              </Button>
            </Box>
          </Box>
        </Box>

      </Box> {/* CIERRE DEL ÁREA PRINCIPAL */}

      <CarritoModal />
    </Box>
  );
}
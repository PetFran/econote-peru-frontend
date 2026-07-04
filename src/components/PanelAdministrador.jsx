import { useState, useEffect } from 'react';
import { Box, Typography, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Chip, CssBaseline, TextField, Button, Alert } from '@mui/material';
import LockOpenIcon from '@mui/icons-material/LockOpen';

export default function PanelAdministrador({ onVolver }) {
  // Estados para el flujo de autenticación JWT
  const [token, setToken] = useState(localStorage.getItem('token_econote') || '');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errorLogin, setErrorLogin] = useState('');

  // Estado para almacenar los pedidos de la base de datos
  const [pedidos, setPedidos] = useState([]);

  // Petición al backend adjuntando el token Bearer JWT
  useEffect(() => {
    if (!token) return;

    fetch('https://econote-peru-backend.onrender.com/api/cuadernos', {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`, // <-- Aquí le presentamos la llave al guardián de Spring Boot
        'Content-Type': 'application/json'
      }
    })
      .then(respuesta => {
        if (respuesta.status === 403 || respuesta.status === 401) {
          // Si el token es rechazado o venció, limpiamos la sesión
          handleLogout();
          throw new Error('Sesión inválida o expirada');
        }
        return respuesta.json();
      })
      .then(datos => setPedidos(datos))
      .catch(error => console.error("Error obteniendo pedidos:", error));
  }, [token]);

  // Procesar el envío del formulario al AuthController de Java
  const handleLogin = async (e) => {
    e.preventDefault();
    setErrorLogin('');

    try {
      const respuesta = await fetch('https://econote-peru-backend.onrender.com/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });

      if (respuesta.ok) {
        const data = await respuesta.json();
        localStorage.setItem('token_econote', data.token); // Guardamos el token de forma segura en el navegador
        setToken(data.token);
      } else {
        setErrorLogin('Usuario o contraseña incorrectos.');
      }
    } catch (err) {
      setErrorLogin('No hay conexión con el servidor de Spring Boot.');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token_econote');
    setToken('');
    setPedidos([]);
  };

  // --- VISTA A: PANTALLA DE LOGIN (Si no se ha autenticado) ---
  if (!token) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', backgroundColor: '#F5F5F5' }}>
        <CssBaseline />
        <Paper elevation={4} sx={{ p: 4, width: 380, borderRadius: 3, textAlign: 'center' }}>
          <Typography variant="h5" sx={{ color: '#2E7D32', fontWeight: 'bold', mb: 1 }}>
            EcoNote Admin
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Ingresa al panel de control de producción
          </Typography>

          {errorLogin && <Alert severity="error" sx={{ mb: 2, textAlign: 'left' }}>{errorLogin}</Alert>}

          <Box component="form" onSubmit={handleLogin} sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
            <TextField label="Usuario" variant="outlined" size="small" value={username} onChange={(e) => setUsername(e.target.value)} required fullWidth />
            <TextField label="Contraseña" type="password" variant="outlined" size="small" value={password} onChange={(e) => setPassword(e.target.value)} required fullWidth />
            <Button type="submit" variant="contained" color="success" size="large" startIcon={<LockOpenIcon />} sx={{ fontWeight: 'bold', mt: 1 }}>
              Iniciar Sesión
            </Button>
          </Box>
        </Paper>
      </Box>
    );
  }

  // --- VISTA B: DASHBOARD PRINCIPAL (Acceso concedido con JWT) ---
  return (
    <Box sx={{ flexGrow: 1, minHeight: '100vh', backgroundColor: '#F5F5F5', p: { xs: 2, md: 5 }, pt: 10 }}>
      <CssBaseline />
      <Paper elevation={3} sx={{ p: 4, borderRadius: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 2, mb: 4 }}>
          <Box>
            <Typography variant="h4" sx={{ color: '#2E7D32', fontWeight: 'bold', mb: 1 }}>
              Dashboard Administrativo
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Gestión y control de pedidos validados directamente en MySQL.
            </Typography>
          </Box>
          
          {/* EL GRUPO DE BOTONES UNIFICADO */}
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button variant="outlined" color="primary" onClick={onVolver}>
              Volver a la Tienda
            </Button>
            <Button variant="outlined" color="error" onClick={handleLogout}>
              Cerrar Sesión
            </Button>
          </Box>
        </Box>

        <TableContainer component={Paper} elevation={0} sx={{ border: '1px solid #e0e0e0' }}>
          <Table sx={{ minWidth: 650 }}>
            <TableHead sx={{ backgroundColor: '#f9f9f9' }}>
              <TableRow>
                <TableCell sx={{ fontWeight: 'bold' }}>Código Pedido</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>Título</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>Especificaciones</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>Precio</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>Estado</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {pedidos.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} align="center" sx={{ py: 3, color: 'text.secondary' }}>
                    No hay cuadernos personalizados en cola de producción.
                  </TableCell>
                </TableRow>
              ) : (
                pedidos.map((pedido) => (
                  <TableRow key={pedido.id} hover>
                    <TableCell sx={{ fontWeight: '600', color: '#424242' }}>{pedido.codigoPedido}</TableCell>
                    <TableCell>{pedido.titulo}</TableCell>
                    <TableCell>
                      {pedido.tamano} — {pedido.hojas} hojas — Tapa {pedido.tapa} ({pedido.tipoHoja}) — Anillado {pedido.anillado}
                    </TableCell>
                    <TableCell sx={{ fontWeight: 'bold' }}>S/ {pedido.precio.toFixed(2)}</TableCell>
                    <TableCell>
                      <Chip label="En Producción" color="success" size="small" sx={{ backgroundColor: '#E8F5E9', color: '#2E7D32', fontWeight: 'bold' }} />
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Box>
  );
}
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import EcoNoteConfigurator from './components/EcoNoteConfigurator';
import PanelAdministrador from './components/PanelAdministrador';
import { Box, Typography } from '@mui/material';
import Nosotros from './components/Nosotros'; 
import Footer from './components/Footer';

export default function App() {
  return (
    <Router>
      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        {/* El Navbar siempre estará arriba (excepto en el Admin gracias a la lógica que le pusimos) */}
        <Navbar /> 

        {/* Aquí se inyectan las páginas dependiendo de la URL */}
        <Box sx={{ flexGrow: 1 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/crear" element={<EcoNoteConfigurator />} />
            <Route path="/admin" element={<PanelAdministrador onVolver={() => window.location.href = '/'} />} />
            
            {/* Dejamos las rutas listas para cuando quieras crear estas páginas */}
            <Route path="/nosotros" element={<Nosotros />} />
            <Route path="/corporativo" element={<Box p={5}><Typography variant="h4">Página: Ventas B2B (En construcción)</Typography></Box>} />
          </Routes>
          {/* NUEVO: El Footer global */}
          <Footer />
        </Box>
      </Box>
    </Router>
  );
}
import { create } from 'zustand';

const PRECIOS = { base: 15, tapaPlantable: 5, portadaPersonalizada: 3, qrDecorativo: 1 };

// Catálogo de diseños automatizados
export const PLANTILLAS_UNIVERSITARIAS = [
  { id: 'sistemas', icono: '💻', nombre: 'Ing. de Sistemas', color: '#0D47A1', titulo: 'Sistemas', subtitulo: 'Código & Algoritmos' },
  { id: 'salud', icono: '🩺', nombre: 'Salud y Medicina', color: '#B71C1C', titulo: 'Clínica', subtitulo: 'Ciencias de la Salud' },
  { id: 'derecho', icono: '⚖️', nombre: 'Derecho', color: '#4A148C', titulo: 'Leyes', subtitulo: 'Justicia & Equidad' },
  { id: 'arquitectura', icono: '📐', nombre: 'Arquitectura', color: '#212121', titulo: 'Proyectos', subtitulo: 'Diseño & Planos' },
  { id: 'negocios', icono: '📊', nombre: 'Negocios', color: '#1B5E20', titulo: 'Gestión', subtitulo: 'Administración & Finanzas' }
];

export const useConfiguratorStore = create((set, get) => ({
  // --- ESTADO INICIAL COMPLETO ---
  titulo: '',
  subtitulo: '',
  nombreEstudiante: '',
  carreraEstudiante: '',
  codigoUniversitario: '',
  portada: 'prediseñada',
  colorFondo: '#212121',
  imagenPortada: null,
  imagenContraportada: null,
  plantillaActiva: null,
  vistaAbierta: false,
  escalaFoto: 1, // 1 = 100% de tamaño
  offsetXFoto: 0,
  offsetYFoto: 0,
  tipoHoja: 'Híbrido', // <-- Ahora es híbrido de forma por defecto
  tamano: 'A4',
  hojas: 100, // Funciona como el total actual sumado
  
  // --- NUEVA ESTRUCTURA DE HOJAS HÍBRIDAS ---
  hojasLimite: 100, 
  hojasRayadas: 100,
  hojasCuadriculadas: 0,
  hojasBlancas: 0,
  
  // --- NUEVOS INDICADORES ECOLÓGICOS ---
  impactoEco: {
    papelSalvadoGr: 350,
    aguaAhorradaLts: 5.0
  },

  anillado: '#333333',   
  tapa: 'Plantable',
  incluyeQR: true,
  precio: 25.0,
  carrito: [],
  modalAbierto: false, // <-- REGRESAMOS AL NOMBRE ORIGINAL
  codigoPedidoGenerado: null, // Guardará el código "ECO-..."

  // --- ACCIONES DE NAVEGACIÓN Y MODAL ---
  setModalAbierto: (estado) => set({ modalAbierto: estado }),
  vaciarCarrito: () => set({ carrito: [] }),

  // --- ACCIONES DE PERSONALIZACIÓN ---
  setTitulo: (nuevoTitulo) => set({ titulo: nuevoTitulo }),
  setSubtitulo: (nuevoSubtitulo) => set({ subtitulo: nuevoSubtitulo }),
  setNombreEstudiante: (nombre) => set({ nombreEstudiante: nombre }),
  setCarreraEstudiante: (carrera) => set({ carreraEstudiante: carrera }),
  setCodigoUniversitario: (codigo) => set({ codigoUniversitario: codigo }),
  // --- NUEVA ACCIÓN: APLICAR PLANTILLA AUTOMÁTICA ---
  // --- NUEVA ACCIÓN: APLICAR Y QUITAR PLANTILLA ---
  aplicarPlantilla: (plantilla) => {
    const estado = get();
    // Si la plantilla que clickeó ya estaba activa, la deseleccionamos
    if (estado.plantillaActiva === plantilla.id) {
      set({
        plantillaActiva: null,
        titulo: '',
        subtitulo: '',
        colorFondo: '#212121' // Vuelve al color oscuro por defecto
      });
    } else {
      // Si es una nueva, la aplicamos
      set({
        plantillaActiva: plantilla.id,
        titulo: plantilla.titulo,
        subtitulo: plantilla.subtitulo,
        colorFondo: plantilla.color
      });
    }
  },
  setColorFondo: (nuevoColor) => set({ colorFondo: nuevoColor }),
  setImagenPortada: (urlImagen) => set({ 
    imagenPortada: urlImagen,
    plantillaActiva: null // Apagamos plantilla si suben foto
  }),
  setEscalaFoto: (valor) => set({ escalaFoto: valor }),
  setOffsetXFoto: (valor) => set({ offsetXFoto: valor }),
  setOffsetYFoto: (valor) => set({ offsetYFoto: valor }),

  setImagenContraportada: (urlImagen) => set({ imagenContraportada: urlImagen }),
  setVistaAbierta: (estado) => set({ vistaAbierta: estado }),


  setTamano: (nuevoTamano) => set({ tamano: nuevoTamano }),
  setAnillado: (nuevoColor) => set({ anillado: nuevoColor }),
  
  // --- NUEVA ACCIÓN CONTROLADORA DE LÍMITE DE HOJAS ---
  setHojasLimite: (nuevoLimite) => {
    set({ 
      hojasLimite: nuevoLimite, 
      hojas: nuevoLimite, 
      hojasRayadas: nuevoLimite, 
      hojasCuadriculadas: 0, 
      hojasBlancas: 0 
    });
    get().calcularImpacto();
  },

  // --- NUEVA ACCIÓN PARA ASIGNACIÓN DINÁMICA CON SLIDERS ---
  actualizarDistribucion: (tipo, cantidad) => {
    const estado = get();
    if (cantidad < 0) return;

    // Evaluamos cuánto suman los otros dos tipos de hojas actualmente
    let otrasHojas = 0;
    if (tipo === 'hojasRayadas') otrasHojas = estado.hojasCuadriculadas + estado.hojasBlancas;
    if (tipo === 'hojasCuadriculadas') otrasHojas = estado.hojasRayadas + estado.hojasBlancas;
    if (tipo === 'hojasBlancas') otrasHojas = estado.hojasRayadas + estado.hojasCuadriculadas;

    // Si la suma no supera el límite elegido (A4/A5), actualizamos
    if (otrasHojas + cantidad <= estado.hojasLimite) {
      set({ [tipo]: cantidad });
      // Actualizamos las hojas totales con la suma real actual
      set({ hojas: otrasHojas + cantidad });
      get().calcularImpacto();
    }
  },

  // --- NUEVO CÁLCULO DE IMPACTO ECO ---
  calcularImpacto: () => {
    const estado = get();
    const totalHojas = estado.hojasRayadas + estado.hojasCuadriculadas + estado.hojasBlancas;
    set({
      impactoEco: {
        papelSalvadoGr: Math.round(totalHojas * 3.5),
        aguaAhorradaLts: parseFloat((totalHojas * 0.05).toFixed(2))
      }
    });
  },
  
  setTapa: (nuevaTapa) => { 
    set({ tapa: nuevaTapa }); 
    get().calcularPrecio(); 
  },
  setPortada: (tipoPortada) => { 
    set({ portada: tipoPortada }); 
    get().calcularPrecio(); 
  },
  toggleQR: () => { 
    set((state) => ({ incluyeQR: !state.incluyeQR })); 
    get().calcularPrecio(); 
  },

  calcularPrecio: () => {
    const estado = get();
    let nuevoPrecio = PRECIOS.base;
    if (estado.tapa === 'Plantable') nuevoPrecio += PRECIOS.tapaPlantable;
    if (estado.portada === 'personalizada') nuevoPrecio += PRECIOS.portadaPersonalizada;
    if (estado.incluyeQR) nuevoPrecio += PRECIOS.qrDecorativo;
    set({ precio: nuevoPrecio });
  },

  // --- LÓGICA DE CARRITO / CONEXIÓN CON SPRING BOOT ---
  agregarAlCarrito: async () => {
    const estadoActual = get();
    
    const nuevoPedido = {
      tamano: estadoActual.tamano,
      hojasTotales: estadoActual.hojasLimite,
      hojasRayadas: estadoActual.hojasRayadas,
      hojasCuadriculadas: estadoActual.hojasCuadriculadas,
      hojasBlancas: estadoActual.hojasBlancas,
      tapa: estadoActual.tapa,
      colorFondo: estadoActual.colorFondo,
      anillado: estadoActual.anillado,
      incluyeQR: estadoActual.incluyeQR,
      titulo: estadoActual.titulo,
      subtitulo: estadoActual.subtitulo,
      nombreEstudiante: estadoActual.nombreEstudiante,
      carreraEstudiante: estadoActual.carreraEstudiante,
      codigoUniversitario: estadoActual.codigoUniversitario,
      precioTotal: estadoActual.precio
    };

    console.log("📦 Enviando pedido a Spring Boot:", nuevoPedido);

    try {
      // Petición HTTP POST hacia tu controlador en Java
      const response = await fetch('https://econote-peru-backend.onrender.com/api/cuadernos', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(nuevoPedido)
      });

      if (response.ok) {
        const dataObtenida = await response.json();
        console.log("✅ ¡Éxito! MySQL guardó el cuaderno con ID:", dataObtenida.id);
        
        // 1. Guardamos el código y abrimos el modal
        set({ 
          modalAbierto: true,
          codigoPedidoGenerado: dataObtenida.codigoPedido 
        }); 

        // 2. Reiniciamos el cuaderno a su estado original automáticamente
        get().resetConfigurador();
        
      } else {
        console.error("❌ Error del servidor al guardar el pedido");
        alert("Hubo un problema al procesar tu pedido en el servidor.");
      }
    } catch (error) {
      console.error("🚨 Error crítico de conexión con el backend:", error);
      alert("No se pudo conectar con el servidor (Spring Boot). Verifica que esté encendido.");
    }
  },
  
  resetConfigurador: () => {
    set({
      titulo: '',
      subtitulo: '',
      colorFondo: '#FF8C00',
      imagenPortada: null,
      imagenContraportada: null,
      tamano: 'A4',
      hojas: 100,
      hojasLimite: 100, 
      hojasRayadas: 100,
      hojasCuadriculadas: 0,
      hojasBlancas: 0,
      anillado: '#212121', 
      tapa: 'Plantable',
      incluyeQR: false,
      nombreEstudiante: '',
      carreraEstudiante: '',
      codigoUniversitario: '',
      escalaFoto: 1,
      offsetXFoto: 0,
      offsetYFoto: 0,
      
      impactoEco: {
        papelSalvadoGr: 350, 
        aguaAhorradaLts: 5.0
      },
    });
    get().calcularPrecio(); 
  }
}));
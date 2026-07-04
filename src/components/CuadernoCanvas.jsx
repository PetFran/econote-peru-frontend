import { Suspense, useRef, useEffect } from 'react';
import { Canvas, useLoader, useFrame } from '@react-three/fiber';
import { TextureLoader, MathUtils } from 'three';
import { OrbitControls, Center, Environment, Text } from '@react-three/drei';
import { useConfiguratorStore } from '../store/useConfiguratorStore';

// 1. Componente cuando NO hay imagen (Color sólido)
function MaterialColor({ colorBase, indiceMaterial }) {
  return <meshStandardMaterial attach={`material-${indiceMaterial}`} color={colorBase} roughness={0.5} />;
}

// NUEVA VERSIÓN QUE SOPORTA PNGs TRANSPARENTES
function MaterialImagen({ url, escala, offsetX, offsetY }) {
  const textura = useLoader(TextureLoader, url);

  useEffect(() => {
    if (textura) {
      textura.colorSpace = 'srgb'; 
      const repeticion = 1 / escala;
      textura.repeat.set(repeticion, repeticion);
      textura.offset.set(
        (1 - repeticion) / 2 + offsetX, 
        (1 - repeticion) / 2 + offsetY
      );
      textura.needsUpdate = true;
    }
  }, [textura, escala, offsetX, offsetY]);

  // CLAVE: transparent={true} permite ver el color del cuaderno debajo del PNG
  return <meshStandardMaterial map={textura} transparent={true} roughness={0.4} metalness={0.1} />;
}

function ModeloCuaderno() {
  // Extraemos el estado completo incluyendo la visibilidad de Apertura y la señal de rotación
  const { 
    colorFondo, anillado, hojas, tamano, titulo, subtitulo, incluyeQR,
    nombreEstudiante, carreraEstudiante, codigoUniversitario,
    imagenPortada, imagenContraportada, vistaAbierta, escalaFoto, offsetXFoto, offsetYFoto
  } = useConfiguratorStore();

  const coverPivotRef = useRef(); // Referencia de bisagra para la Tapa Frontal
  const notebookGroupRef = useRef(); // Referencia de giro global para la Foto Trasera

  // Geometría y dimensiones dinámicas exactas
  const grosorCalculado = hojas * 0.003; 
  const ancho = tamano === 'A4' ? 3 : 2.2;
  const alto = tamano === 'A4' ? 4 : 3;
  const posicionAnilladoX = tamano === 'A4' ? -1.6 : -1.2;
  const colorPapel = "#E0E0D0"; 

  // --- HILO DE ANIMACIÓN Y EXPORTACIÓN EN TIEMPO REAL ---
  useFrame((state, delta) => {
    // A. Animación suave para abrir/cerrar la tapa del cuaderno
    if (coverPivotRef.current) {
      const targetRotation = vistaAbierta ? -Math.PI * 0.85 : 0; // -150 grados aprox
      coverPivotRef.current.rotation.y = MathUtils.lerp(coverPivotRef.current.rotation.y, targetRotation, 6 * delta);
    }

    // B. Control de rotación del plano para la captura del reverso
    const trigger = useConfiguratorStore.getState().resetRotationTrigger;
    if (trigger && notebookGroupRef.current) {
      notebookGroupRef.current.rotation.y = Math.PI; // Da la vuelta instantánea
      state.gl.render(state.scene, state.camera); // Captura los píxeles traseros
    } else if (notebookGroupRef.current) {
      notebookGroupRef.current.rotation.y = 0; // Regresa al frente de inmediato
    }
  });

  return (
    <group ref={notebookGroupRef}>
      
      {/* CAPA 1: TAPA TRASERA (Ubicada físicamente al fondo del bloque) */}
      <group position={[0, 0, -(grosorCalculado / 2) - 0.01]}>
        {/* EL CARTÓN DEL CUADERNO (Siempre sólido) */}
        <mesh castShadow receiveShadow>
          <boxGeometry args={[ancho, alto, 0.02]} />
          <meshStandardMaterial attach="material-0" color={colorFondo || '#FF8C00'} />
          <meshStandardMaterial attach="material-1" color={colorFondo || '#FF8C00'} />
          <meshStandardMaterial attach="material-2" color={colorFondo || '#FF8C00'} />
          <meshStandardMaterial attach="material-3" color={colorFondo || '#FF8C00'} />
          <meshStandardMaterial attach="material-4" color={colorFondo || '#FF8C00'} roughness={0.5} />
          <meshStandardMaterial attach="material-5" color={colorFondo || '#FF8C00'} />
        </mesh>

        {/* LA FOTO FLOTANTE (Solo si existe) */}
        {imagenContraportada && (
          <mesh position={[0, 0, -0.011]} rotation={[0, Math.PI, 0]}>
            <planeGeometry args={[ancho, alto]} />
            <MaterialImagen url={imagenContraportada} escala={escalaFoto} offsetX={offsetXFoto} offsetY={offsetYFoto} />
          </mesh>
        )}

        {/* CÓDIGO QR */}
        {incluyeQR && (
          <group position={[0, 0, -0.015]} rotation={[0, Math.PI, 0]}>
            <mesh><planeGeometry args={[0.6, 0.6]} /><meshStandardMaterial color="#ffffff" roughness={0.8} /></mesh>
            <mesh position={[0, 0, 0.01]}><planeGeometry args={[0.5, 0.5]} /><meshStandardMaterial color="#111111" wireframe={true} /> </mesh>
            <Text position={[0, -0.4, 0.01]} fontSize={0.06} color="#ffffff" textAlign="center">SCAN ME</Text>
          </group>
        )}
      </group>

      {/* CAPA 2: BLOQUE DE HOJAS INTERNAS (Cuerpo central del cuaderno) */}
      <mesh position={[0.05, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[ancho - 0.1, alto - 0.1, grosorCalculado]} />
        <meshStandardMaterial attach="material-0" color={colorPapel} roughness={1} />
        <meshStandardMaterial attach="material-1" color={colorPapel} roughness={1} />
        <meshStandardMaterial attach="material-2" color={colorPapel} roughness={1} />
        <meshStandardMaterial attach="material-3" color={colorPapel} roughness={1} />
        <meshStandardMaterial attach="material-4" color="#ffffff" roughness={0.9} />
        <meshStandardMaterial attach="material-5" color="#ffffff" roughness={0.9} />
      </mesh>

      {/* CAPA 3: TAPA FRONTAL CON SISTEMA DE BISAGRA EN EL ANILLADO */}
      <group position={[posicionAnilladoX, 0, (grosorCalculado / 2) + 0.01]} ref={coverPivotRef}>
        <group position={[-posicionAnilladoX, 0, 0]}>
          
          {/* EL CARTÓN DEL CUADERNO (Siempre sólido) */}
          <mesh castShadow receiveShadow>
            <boxGeometry args={[ancho, alto, 0.02]} />
            <meshStandardMaterial attach="material-0" color={colorFondo || '#FF8C00'} />
            <meshStandardMaterial attach="material-1" color={colorFondo || '#FF8C00'} />
            <meshStandardMaterial attach="material-2" color={colorFondo || '#FF8C00'} />
            <meshStandardMaterial attach="material-3" color={colorFondo || '#FF8C00'} />
            <meshStandardMaterial attach="material-4" color={colorFondo || '#FF8C00'} />
            <meshStandardMaterial attach="material-5" color={colorFondo || '#FF8C00'} roughness={0.5} />
          </mesh>

          {/* LA FOTO FLOTANTE (Solo si existe) */}
          {imagenPortada && (
            <mesh position={[0, 0, 0.011]}>
              <planeGeometry args={[ancho, alto]} />
              <MaterialImagen url={imagenPortada} escala={escalaFoto} offsetX={offsetXFoto} offsetY={offsetYFoto} />
            </mesh>
          )}

          {/* --- TEXTOS ADHERIDOS AL FRENTE (Se mueven coordinadamente con la tapa al abrirse) --- */}
          {titulo && (
            <Text position={[0, alto * 0.1, 0.011]} fontSize={0.25} color="#ffffff" fontWeight="bold" anchorX="center" anchorY="middle" textAlign="center">
              {titulo}
            </Text>
          )}

          {subtitulo && (
            <Text position={[0, (alto * 0.1) - 0.5, 0.011]} fontSize={0.15} color="#f0f0f0" anchorX="center" anchorY="middle" textAlign="center">
              {subtitulo}
            </Text>
          )}

          {(nombreEstudiante || carreraEstudiante || codigoUniversitario) && (
            <Text position={[0, -(alto / 2) + 1.1, 0.011]} fontSize={0.09} color="#ffffff" fontWeight="medium" anchorX="center" anchorY="middle" textAlign="center">
              {`${nombreEstudiante || ''}\n${carreraEstudiante || ''} ${codigoUniversitario ? `[${codigoUniversitario}]` : ''}`}
            </Text>
          )}

          <Text position={[0, -(alto / 2) + 0.4, 0.011]} fontSize={0.08} color="#ffffff" fillOpacity={0.6} letterSpacing={0.1}>
            EcoNote Perú
          </Text>
        </group>
      </group>

      {/* ANILLADO METÁLICO ESTRUCTURAL (Estático en el centro del eje) */}
      <mesh position={[posicionAnilladoX, 0, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.06, 0.06, alto + 0.15, 32]} />
        <meshStandardMaterial color={anillado || '#333333'} roughness={0.2} metalness={0.8} />
      </mesh>

    </group>
  );
}

function CargandoModelo() {
  return (
    <mesh>
      <boxGeometry args={[1, 1, 1]} />
      <meshBasicMaterial color="#2E7D32" wireframe />
    </mesh>
  );
}

export default function CuadernoCanvas() {
  return (
    <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}>
      <Canvas 
        shadows
        camera={{ position: [0, 0, 8.5], fov: 45 }}
        gl={{ preserveDrawingBuffer: true, antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 10, 5]} intensity={1.5} castShadow />

        <Suspense fallback={<CargandoModelo />}>
          <Center>
            <ModeloCuaderno />
          </Center>
          <Environment preset="city" />
        </Suspense>

        <OrbitControls 
          makeDefault 
          enablePan={false} 
          enableZoom={true} 
          minDistance={4} 
          maxDistance={12} 
          autoRotate 
          autoRotateSpeed={0.5} 
        />
      </Canvas>
    </div>
  );
}
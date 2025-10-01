import React, { useState, useMemo, useEffect } from 'react';
import { Aperture, Heart, Droplet, Sun, Zap, Leaf, Star, Users, Briefcase, MessageSquare } from 'lucide-react';

// Definición de las 5 paletas de color
const PALETTES = [
    {
        name: "Natural & Fresca",
        theme: "confianza y naturaleza",
        bg: '#A3D9A5', // Verde menta
        primary: '#3BA55C', // Verde hoja
        secondary: '#4ABDAC', // Azul agua
        text: '#014D40', // Verde oscuro para contraste
        icon: Leaf,
        colors: [
            { id: 1, name: "Verde Hoja", hex: "#3BA55C" },
            { id: 2, name: "Verde Menta", hex: "#A3D9A5" },
            { id: 3, name: "Azul Agua", hex: "#4ABDAC" },
        ]
    },
    {
        name: "Agua & Pureza",
        theme: "limpieza y calma",
        bg: '#F5F5F5', // Gris Neutro
        primary: '#083D77', // Azul profundo
        secondary: '#5BC0EB', // Azul claro
        text: '#083D77',
        icon: Droplet,
        colors: [
            { id: 1, name: "Azul Claro", hex: "#5BC0EB" },
            { id: 2, name: "Azul Profundo", hex: "#083D77" },
            { id: 3, name: "Verde Agua", hex: "#4FB286" },
        ]
    },
    {
        name: "Bienestar & Armonía",
        theme: "cercanía y cuidado",
        bg: '#F4E1D2', // Arena clara
        primary: '#7A5C58', // Marrón tierra
        secondary: '#F6BDC0', // Rosa suave
        text: '#7A5C58',
        icon: Heart,
        colors: [
            { id: 1, name: "Rosa Suave", hex: "#F6BDC0" },
            { id: 2, name: "Verde Salvia", hex: "#9DB5B2" },
            { id: 3, name: "Arena Clara", hex: "#F4E1D2" },
        ]
    },
    {
        name: "Energía & Vitalidad",
        theme: "optimismo y motivación",
        bg: '#FFD23F', // Amarillo sol
        primary: '#FF914D', // Naranja vital
        secondary: '#00A676', // Verde brillante
        text: '#FF914D',
        icon: Sun,
        colors: [
            { id: 1, name: "Amarillo Sol", hex: "#FFD23F" },
            { id: 2, name: "Naranja Vital", hex: "#FF914D" },
            { id: 3, name: "Azul Cielo", hex: "#3C91E6" },
        ]
    },
    {
        name: "Minimalista & Elegante",
        theme: "profesionalidad y exclusividad",
        bg: '#F5F0E1', // Beige
        primary: '#014D40', // Verde Oscuro
        secondary: '#6B8E23', // Verde Oliva
        text: '#014D40',
        icon: Star,
        colors: [
            { id: 1, name: "Verde Oscuro", hex: "#014D40" },
            { id: 2, name: "Verde Oliva", hex: "#6B8E23" },
            { id: 3, name: "Gris Piedra", hex: "#A9A9A9" },
        ]
    }
];

// Datos ficticios para las historias destacadas
const HIGHLIGHT_STORIES = [
    { title: "Team", icon: Users },         
    { title: "Servicios", icon: Briefcase }, 
    { title: "Testimonios", icon: MessageSquare }, 
    { title: "Tips", icon: Zap },           
];

// Función de utilidad para determinar si un color hexadecimal es oscuro (luminancia < 0.5)
const isDark = (hex) => {
    const cleanHex = hex.replace('#', '');
    if (cleanHex.length !== 6) return false;
    // Convertir a R, G, B
    const r = parseInt(cleanHex.substring(0, 2), 16);
    const g = parseInt(cleanHex.substring(2, 4), 16);
    const b = parseInt(cleanHex.substring(4, 6), 16);
    // Calcular luminancia relativa (fórmula WCAG simple)
    const luminance = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
    // Usamos un umbral ligeramente más alto (0.55) para ser más estrictos con el blanco
    return luminance < 0.55; 
};

// --- Componente principal de la aplicación ---
const App = () => {
    // Índice para la paleta actual (0 a 4)
    const [paletteIndex, setPaletteIndex] = useState(0); // Iniciamos en Natural & Fresca

    // Obtener la paleta actual usando useMemo para optimización
    const currentPalette = useMemo(() => PALETTES[paletteIndex], [paletteIndex]);

    // Función para cambiar a la siguiente paleta
    const nextPalette = () => {
        setPaletteIndex((prevIndex) => (prevIndex + 1) % PALETTES.length);
    };
    
    // LÓGICA DE CONTRASTE GLOBAL PARA LOS ÍCONOS DE HISTORIAS
    const globalIconColor = useMemo(() => {
        // Obtenemos los colores que se usarán para los 4 highlights (cíclicamente, los 3 primeros)
        const highlightColors = HIGHLIGHT_STORIES.map((_, index) => 
            currentPalette.colors[index % currentPalette.colors.length]
        );
        
        // Si ALGUN color de fondo es oscuro (y requiere contraste blanco), 
        // forzamos a que TODOS los íconos sean blancos por consistencia.
        const shouldBeWhite = highlightColors.some(color => isDark(color.hex));

        // Si es necesario el blanco, usamos blanco. De lo contrario, usamos el color de texto de la paleta (oscuro).
        return shouldBeWhite ? '#FFFFFF' : currentPalette.text;

    }, [currentPalette]);


    // Renderizado del componente de la Historia Destacada
    const HighlightCircle = ({ title, Icon, color }) => {
        
        // Aplicamos una sombra suave si el color global es blanco para mejorar el contraste
        const iconStyle = { 
            color: globalIconColor, 
            ...(globalIconColor === '#FFFFFF' && { 
                textShadow: '0 0 4px rgba(0, 0, 0, 0.3)' // Sombra negra suave para levantar el blanco
            })
        };

        return (
            <div className="flex flex-col items-center w-20 sm:w-24 flex-shrink-0">
                {/* Contenedor del anillo de historia destacada */}
                <div 
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center p-0.5 transition-all duration-500 ease-in-out border-2 sm:border-3 shadow-md"
                    // Borde siempre del color primario
                    style={{ borderColor: currentPalette.primary }} 
                >
                    {/* El contenido interior (el fondo de color y el icono) */}
                    <div 
                        className="w-full h-full rounded-full flex items-center justify-center transition-all duration-500"
                        // Fondo del icono usa el color asignado (cíclico)
                        style={{ backgroundColor: color.hex }}
                    >
                        {/* El color del icono es globalIconColor para uniformidad */}
                        <Icon size={28} style={iconStyle} />
                    </div>
                </div>
                {/* Título */}
                <p className="mt-1 text-xs sm:text-sm font-medium whitespace-nowrap overflow-hidden text-ellipsis" style={{ color: currentPalette.text }}>
                    {title}
                </p>
            </div>
        );
    };

    return (
        // Fondo de la ventana estático
        <div className="min-h-screen flex items-start justify-center p-4 bg-gray-100 dark:bg-gray-800 transition-colors duration-500">
            <div 
                // FONDO DE LA TARJETA: Fijo en blanco (bg-white)
                className="w-full max-w-xl bg-white rounded-2xl shadow-2xl p-6 sm:p-8 border border-gray-200 transform transition-all duration-500 mt-8 sm:mt-12"
                style={{ color: currentPalette.text }} // El color de texto sigue siendo dinámico
            >
                
                {/* --- SECCIÓN SUPERIOR DEL PERFIL (Estática) --- */}
                <header className="flex flex-col items-center border-b pb-6 mb-6" style={{ borderColor: currentPalette.text + '30' }}>
                    
                    {/* LOGO: Borde Dinámico */}
                    <div 
                        // Contenedor del anillo (borde usa primary color)
                        className="w-24 h-24 sm:w-32 sm:h-32 rounded-full flex items-center justify-center p-0.5 border-4 shadow-lg transition-all duration-500"
                        style={{ borderColor: currentPalette.primary }}
                    >
                        {/* Contenido interior (Foto de perfil) */}
                        <div className="w-full h-full rounded-full bg-gray-200 border-2 border-white overflow-hidden flex items-center justify-center">
                            <img 
                                src="https://placehold.co/128x128/9CA3AF/FFFFFF?text=Logo" 
                                alt="Foto de Perfil" 
                                className="w-full h-full object-cover"
                                // Fallback para la imagen
                                onError={(e) => {e.target.onerror = null; e.target.src='https://placehold.co/128x128/9CA3AF/FFFFFF?text=Logo';}} 
                            />
                        </div>
                    </div>
                    
                    <h1 className="text-2xl sm:text-3xl font-bold mt-3" style={{ color: currentPalette.primary }}>@BienestarDigital</h1>
                    <p className="text-sm sm:text-base text-gray-500">Comunidad de vida saludable | CEO: Jane Doe</p>
                    <div className="mt-3 flex space-x-4">
                        <span className="text-center">
                            <span className="block font-bold text-lg">1.2K</span>
                            <span className="block text-xs text-gray-500">Publicaciones</span>
                        </span>
                        <span className="text-center">
                            <span className="block font-bold text-lg">56.8K</span>
                            <span className="block text-xs text-gray-500">Seguidores</span>
                        </span>
                        <span className="text-center">
                            <span className="block font-bold text-lg">450</span>
                            <span className="block text-xs text-gray-500">Siguiendo</span>
                        </span>
                    </div>
                </header>

                {/* --- SECCIÓN DE PALETA ACTIVA Y BOTÓN (Interactiva) --- */}
                {/* Esta sección usa colores secundarios como acento y se mantiene dinámica */}
                <div className="mb-8 p-4 rounded-xl border-2 shadow-inner transition-all duration-500" style={{ borderColor: currentPalette.secondary, backgroundColor: currentPalette.secondary + '20' }}>
                    <div className="flex items-center justify-between flex-wrap gap-3">
                        <div>
                            <p className="text-sm font-semibold uppercase" style={{ color: currentPalette.primary }}>
                                Paleta Activa:
                            </p>
                            <h2 className="text-xl font-extrabold" style={{ color: currentPalette.text }}>
                                {currentPalette.name}
                            </h2>
                            <p className="text-xs text-gray-600 mt-1">
                                Emoción: <span className="font-semibold">{currentPalette.theme}</span>
                            </p>
                        </div>
                        <button
                            onClick={nextPalette}
                            className="flex items-center space-x-2 px-4 py-2 bg-gray-800 text-white rounded-full font-semibold text-sm shadow-lg hover:bg-gray-700 transition duration-300 transform hover:scale-[1.05] focus:outline-none focus:ring-4 focus:ring-gray-300"
                        >
                            <currentPalette.icon size={18} className="animate-pulse" />
                            <span>Siguiente Paleta</span>
                        </button>
                    </div>
                </div>

                {/* --- SECCIÓN DE HISTORIAS DESTACADAS (Dinámica) --- */}
                <section className="mb-8">
                    <h3 className="text-lg font-bold mb-4" style={{ color: currentPalette.text }}>
                        ✨ Historias Destacadas
                    </h3>
                    <div className="flex space-x-4 overflow-x-auto pb-2 scrollbar-hide justify-between sm:justify-start sm:space-x-6"> 
                        {HIGHLIGHT_STORIES.map((story, index) => (
                            <HighlightCircle
                                key={story.title}
                                title={story.title}
                                Icon={story.icon}
                                // Utiliza los colores de la paleta actual de forma cíclica
                                color={currentPalette.colors[index % currentPalette.colors.length]}
                            />
                        ))}
                    </div>
                </section>
                
                {/* --- GRID DE PUBLICACIONES (Dinámica) --- */}
                <section>
                    <h3 className="text-lg font-bold mb-4" style={{ color: currentPalette.text }}>
                        📸 Publicaciones Recientes
                    </h3>
                    <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
                        {[1, 2, 3, 4, 5, 6].map((i) => (
                            <div key={i} className="aspect-square bg-gray-200 rounded-lg overflow-hidden shadow-sm transition duration-300 hover:opacity-80">
                                <img 
                                    // El color de fondo del placeholder es el color primario de la paleta
                                    src={`https://placehold.co/300x300/${currentPalette.primary.substring(1)}/ffffff?text=Post+${i}`} 
                                    alt={`Publicación ${i}`} 
                                    className="w-full h-full object-cover"
                                    // Fallback para la imagen
                                    onError={(e) => {e.target.onerror = null; e.target.src='https://placehold.co/300x300/CCCCCC/000000?text=Post';}} 
                                />
                            </div>
                        ))}
                    </div>
                </section>

                {/* Estilo para ocultar la barra de scroll en la sección de historias (compatibilidad) */}
                <style jsx="true">{`
                    .scrollbar-hide::-webkit-scrollbar {
                        display: none;
                    }
                    .scrollbar-hide {
                        -ms-overflow-style: none; /* IE and Edge */
                        scrollbar-width: none; /* Firefox */
                    }
                `}</style>
            </div>
        </div>
    );
};

export default App;

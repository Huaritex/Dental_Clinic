import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter } from 'lucide-react';
import axios from 'axios';
import { toast } from 'react-toastify';
import ShinyText from '../components/ShinyText';
import './Services.css';

const Services = () => {
  const [tratamientos, setTratamientos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('nombre');

  useEffect(() => {
    fetchTratamientos();
  }, []);

  const fetchTratamientos = async () => {
    try {
      const response = await axios.get('http://localhost:8000/api/tratamientos/');
      setTratamientos(response.data.results || response.data);
    } catch (error) {
      toast.error('Error al cargar los tratamientos');
      console.error(error);
      // Datos de ejemplo si falla la API
      setTratamientos(mockTratamientos);
    } finally {
      setLoading(false);
    }
  };

  const mockTratamientos = [
    {
      id: 1,
      nombre: 'Limpieza Dental Profunda',
      descripcion: 'Profilaxis completa con ultrasonido y pulido dental. Incluye evaluación periodontal.',
      duracion_estimada: 60,
      precio: '80.00',
      icono: '🦷'
    },
    {
      id: 2,
      nombre: 'Ortodoncia con Brackets',
      descripcion: 'Tratamiento completo con brackets metálicos o estéticos. Incluye mantenimientos mensuales.',
      duracion_estimada: 90,
      precio: '1500.00',
      icono: '😁'
    },
    {
      id: 3,
      nombre: 'Blanqueamiento Dental',
      descripcion: 'Blanqueamiento profesional con luz LED. Resultados visibles desde la primera sesión.',
      duracion_estimada: 90,
      precio: '400.00',
      icono: '✨'
    },
    {
      id: 4,
      nombre: 'Implantes Dentales',
      descripcion: 'Implante de titanio de alta calidad con corona de porcelana. Garantía de por vida.',
      duracion_estimada: 120,
      precio: '2500.00',
      icono: '🔧'
    },
    {
      id: 5,
      nombre: 'Endodoncia',
      descripcion: 'Tratamiento de conductos con tecnología rotativa. Proceso indoloro con anestesia local.',
      duracion_estimada: 90,
      precio: '350.00',
      icono: '💉'
    },
    {
      id: 6,
      nombre: 'Periodoncia',
      descripcion: 'Tratamiento especializado de encías y tejidos periodontales. Prevención de gingivitis.',
      duracion_estimada: 75,
      precio: '200.00',
      icono: '🌟'
    },
    {
      id: 7,
      nombre: 'Carillas de Porcelana',
      descripcion: 'Carillas estéticas de porcelana para mejorar la apariencia de tus dientes.',
      duracion_estimada: 120,
      precio: '800.00',
      icono: '💎'
    },
    {
      id: 8,
      nombre: 'Extracción de Muelas',
      descripcion: 'Extracción simple o quirúrgica de piezas dentales. Incluye medicación post-operatoria.',
      duracion_estimada: 45,
      precio: '150.00',
      icono: '🦴'
    },
    {
      id: 9,
      nombre: 'Restauración con Resina',
      descripcion: 'Rellenos estéticos con resina del color del diente. Sin amalgamas.',
      duracion_estimada: 60,
      precio: '120.00',
      icono: '🎨'
    }
  ];

  const filteredTratamientos = tratamientos
    .filter(t => 
      t.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.descripcion.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === 'precio') {
        return parseFloat(a.precio) - parseFloat(b.precio);
      } else if (sortBy === 'precio-desc') {
        return parseFloat(b.precio) - parseFloat(a.precio);
      } else if (sortBy === 'duracion') {
        return a.duracion_estimada - b.duracion_estimada;
      }
      return a.nombre.localeCompare(b.nombre);
    });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <main className="services-page">
      <section className="services-hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="page-title">
              <ShinyText className="large">Nuestros Servicios</ShinyText>
            </h1>
            <p className="page-subtitle">
              Ofrecemos una amplia gama de tratamientos dentales con tecnología de vanguardia
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="services-filters">
            <div className="search-box">
              <Search size={20} />
              <input
                type="text"
                placeholder="Buscar tratamiento..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="filter-box">
              <Filter size={20} />
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                <option value="nombre">Ordenar por nombre</option>
                <option value="precio">Precio: Menor a Mayor</option>
                <option value="precio-desc">Precio: Mayor a Menor</option>
                <option value="duracion">Duración</option>
              </select>
            </div>
          </div>

          {loading ? (
            <div className="loading-container">
              <div className="spinner"></div>
              <p>Cargando tratamientos...</p>
            </div>
          ) : (
            <motion.div
              className="services-grid"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {filteredTratamientos.map((tratamiento) => (
                <motion.div
                  key={tratamiento.id}
                  className="service-item card hover-lift"
                  variants={itemVariants}
                  whileHover={{ scale: 1.03 }}
                >
                  <div className="service-item-header">
                    <div className="service-item-icon">
                      <span>{tratamiento.icono || '🦷'}</span>
                    </div>
                    <span className="badge badge-primary">
                      {tratamiento.duracion_estimada} min
                    </span>
                  </div>

                  <h3 className="service-item-title">{tratamiento.nombre}</h3>
                  <p className="service-item-description">{tratamiento.descripcion}</p>

                  <div className="service-item-footer">
                    <div className="service-item-price">
                      <span className="price-label">Desde</span>
                      <span className="price-value">S/. {parseFloat(tratamiento.precio).toFixed(2)}</span>
                    </div>
                    <a href="/appointments" className="btn btn-primary btn-small">
                      Agendar
                    </a>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {!loading && filteredTratamientos.length === 0 && (
            <div className="empty-state">
              <p>No se encontraron tratamientos</p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
};

export default Services;

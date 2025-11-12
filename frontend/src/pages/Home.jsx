import { motion } from 'framer-motion';
import { Sparkles, Star, Award, Clock, Shield, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import ShinyText from '../components/ShinyText';
import './Home.css';

const Home = () => {
  const features = [
    {
      icon: <Award />,
      title: 'Profesionales Certificados',
      description: 'Equipo médico altamente capacitado y con años de experiencia'
    },
    {
      icon: <Clock />,
      title: 'Atención Rápida',
      description: 'Agende su cita en minutos y sea atendido puntualmente'
    },
    {
      icon: <Shield />,
      title: 'Tecnología Avanzada',
      description: 'Equipos de última generación para mejores resultados'
    },
    {
      icon: <Heart />,
      title: 'Cuidado Personalizado',
      description: 'Tratamientos diseñados específicamente para ti'
    }
  ];

  const services = [
    {
      title: 'Limpieza Dental',
      description: 'Profilaxis completa para mantener tu sonrisa saludable',
      price: 'Desde S/. 80',
      icon: '🦷',
      color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    },
    {
      title: 'Ortodoncia',
      description: 'Brackets y alineadores invisibles para sonrisas perfectas',
      price: 'Desde S/. 1,500',
      icon: '😁',
      color: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
    },
    {
      title: 'Blanqueamiento',
      description: 'Tratamiento profesional para dientes más blancos',
      price: 'Desde S/. 400',
      icon: '✨',
      color: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
    },
    {
      title: 'Implantes',
      description: 'Soluciones permanentes para dientes perdidos',
      price: 'Desde S/. 2,500',
      icon: '🔧',
      color: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)'
    },
    {
      title: 'Endodoncia',
      description: 'Tratamiento de conductos con tecnología indolora',
      price: 'Desde S/. 350',
      icon: '💉',
      color: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)'
    },
    {
      title: 'Periodoncia',
      description: 'Cuidado especializado de encías y tejidos',
      price: 'Desde S/. 200',
      icon: '🌟',
      color: 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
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
    <main className="home">
      {/* Hero Section */}
      <section className="hero bg-pattern">
        <div className="container">
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="hero-badge"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring' }}
            >
              <Sparkles size={16} />
              <span>Tu sonrisa merece lo mejor</span>
            </motion.div>

            <h1 className="hero-title">
              <ShinyText className="large">
                Sonrisas Perfectas
              </ShinyText>
              <br />
              Comienzan Aquí
            </h1>

            <p className="hero-description">
              Clínica dental moderna con tecnología de vanguardia y profesionales
              comprometidos con tu salud bucal. Agenda tu cita hoy y descubre
              la diferencia de un servicio premium.
            </p>

            <div className="hero-actions">
              <Link to="/appointments" className="btn btn-primary btn-large">
                Agendar Cita Ahora
                <Sparkles size={20} />
              </Link>
              <Link to="/services" className="btn btn-secondary btn-large">
                Ver Servicios
              </Link>
            </div>

            <div className="hero-stats">
              <div className="stat">
                <Star className="stat-icon" />
                <div className="stat-content">
                  <span className="stat-number">4.9</span>
                  <span className="stat-label">Calificación</span>
                </div>
              </div>
              <div className="stat">
                <div className="stat-content">
                  <span className="stat-number">5,000+</span>
                  <span className="stat-label">Pacientes Felices</span>
                </div>
              </div>
              <div className="stat">
                <div className="stat-content">
                  <span className="stat-number">15+</span>
                  <span className="stat-label">Años Experiencia</span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="hero-image"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="hero-image-card float">
              <div className="image-placeholder">
                <span className="emoji">😁</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section features-section">
        <div className="container">
          <motion.div
            className="grid grid-4"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="feature-card card"
                variants={itemVariants}
              >
                <div className="feature-icon">
                  {feature.icon}
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section services-section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title">
              <ShinyText className="medium">Nuestros Servicios</ShinyText>
            </h2>
            <p className="section-subtitle">
              Tratamientos dentales completos con la mejor tecnología y atención personalizada
            </p>
          </motion.div>

          <motion.div
            className="grid grid-3"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {services.map((service, index) => (
              <motion.div
                key={index}
                className="service-card card hover-lift"
                variants={itemVariants}
                whileHover={{ scale: 1.03 }}
              >
                <div className="service-icon" style={{ background: service.color }}>
                  <span>{service.icon}</span>
                </div>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-description">{service.description}</p>
                <div className="service-price">{service.price}</div>
                <Link to="/appointments" className="btn btn-secondary btn-small">
                  Agendar
                </Link>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            className="cta-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
          >
            <Link to="/services" className="btn btn-primary">
              Ver Todos los Servicios
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <motion.div
            className="cta-card glass-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="cta-title">
              ¿Listo para tu mejor sonrisa?
            </h2>
            <p className="cta-description">
              Agenda tu cita hoy y recibe una evaluación dental completamente gratis
            </p>
            <Link to="/appointments" className="btn btn-accent btn-large">
              Agendar Cita Gratuita
              <Sparkles size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default Home;

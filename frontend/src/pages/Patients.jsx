import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Phone, Calendar, MapPin, FileText } from 'lucide-react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import ShinyText from '../components/ShinyText';
import './Patients.css';

const Patients = () => {
  const [pacientes, setPacientes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedPaciente, setSelectedPaciente] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchPacientes();
  }, []);

  const fetchPacientes = async () => {
    try {
      const response = await axios.get('http://localhost:8000/api/pacientes/');
      setPacientes(response.data.results || response.data);
    } catch (error) {
      console.error(error);
      toast.error('Error al cargar los pacientes');
      // Datos de ejemplo
      setPacientes(mockPacientes);
    } finally {
      setLoading(false);
    }
  };

  const mockPacientes = [
    {
      id: 1,
      nombre: 'Juan',
      apellido: 'Pérez García',
      email: 'juan.perez@email.com',
      telefono: '+51 987 654 321',
      dni: '12345678',
      fecha_nacimiento: '1990-05-15',
      direccion: 'Av. Principal 123, Lima',
      fecha_registro: '2024-01-15T10:30:00',
    },
    {
      id: 2,
      nombre: 'María',
      apellido: 'González López',
      email: 'maria.gonzalez@email.com',
      telefono: '+51 987 654 322',
      dni: '23456789',
      fecha_nacimiento: '1985-08-20',
      direccion: 'Jr. Los Olivos 456, Lima',
      fecha_registro: '2024-02-10T14:20:00',
    },
    {
      id: 3,
      nombre: 'Carlos',
      apellido: 'Rodríguez Sánchez',
      email: 'carlos.rodriguez@email.com',
      telefono: '+51 987 654 323',
      dni: '34567890',
      fecha_nacimiento: '1992-03-10',
      direccion: 'Calle Las Flores 789, Lima',
      fecha_registro: '2024-03-05T09:15:00',
    },
  ];

  const handleViewDetails = (paciente) => {
    setSelectedPaciente(paciente);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedPaciente(null);
  };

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

  const formatDate = (dateString) => {
    try {
      return format(new Date(dateString), "d 'de' MMMM, yyyy", { locale: es });
    } catch (error) {
      return dateString;
    }
  };

  return (
    <main className="patients-page">
      <section className="patients-hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="page-title">
              <ShinyText className="large">Nuestros Pacientes</ShinyText>
            </h1>
            <p className="page-subtitle">
              Gestión y seguimiento de pacientes registrados en la clínica
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {loading ? (
            <div className="loading-container">
              <div className="spinner"></div>
              <p>Cargando pacientes...</p>
            </div>
          ) : (
            <>
              <div className="patients-stats">
                <motion.div
                  className="stat-card card"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="stat-icon">
                    <User />
                  </div>
                  <div className="stat-info">
                    <span className="stat-number">{pacientes.length}</span>
                    <span className="stat-label">Pacientes Registrados</span>
                  </div>
                </motion.div>

                <motion.div
                  className="stat-card card"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                >
                  <div className="stat-icon">
                    <Calendar />
                  </div>
                  <div className="stat-info">
                    <span className="stat-number">
                      {pacientes.length > 0 ? new Date().getFullYear() : 0}
                    </span>
                    <span className="stat-label">Año Actual</span>
                  </div>
                </motion.div>
              </div>

              <motion.div
                className="patients-grid"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                {pacientes.map((paciente) => (
                  <motion.div
                    key={paciente.id}
                    className="patient-card card hover-lift"
                    variants={itemVariants}
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className="patient-avatar">
                      <User size={40} />
                    </div>

                    <div className="patient-info">
                      <h3 className="patient-name">
                        {paciente.nombre} {paciente.apellido}
                      </h3>

                      <div className="patient-details">
                        <div className="detail-item">
                          <Mail size={16} />
                          <span>{paciente.email}</span>
                        </div>
                        <div className="detail-item">
                          <Phone size={16} />
                          <span>{paciente.telefono}</span>
                        </div>
                        <div className="detail-item">
                          <FileText size={16} />
                          <span>DNI: {paciente.dni}</span>
                        </div>
                        <div className="detail-item">
                          <Calendar size={16} />
                          <span>Registrado: {formatDate(paciente.fecha_registro)}</span>
                        </div>
                      </div>

                      <button
                        className="btn btn-primary btn-small"
                        onClick={() => handleViewDetails(paciente)}
                      >
                        Ver Detalles
                      </button>
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              {pacientes.length === 0 && (
                <div className="empty-state">
                  <p>No hay pacientes registrados</p>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* Modal de Detalles */}
      {showModal && selectedPaciente && (
        <div className="modal-overlay" onClick={closeModal}>
          <motion.div
            className="modal-content glass-card"
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            <button className="modal-close" onClick={closeModal}>×</button>
            
            <div className="modal-header">
              <div className="modal-avatar">
                <User size={60} />
              </div>
              <h2>{selectedPaciente.nombre} {selectedPaciente.apellido}</h2>
            </div>

            <div className="modal-body">
              <div className="detail-section">
                <h3>Información de Contacto</h3>
                <div className="detail-grid">
                  <div className="detail-item">
                    <Mail size={20} />
                    <div>
                      <span className="detail-label">Email</span>
                      <span className="detail-value">{selectedPaciente.email}</span>
                    </div>
                  </div>
                  <div className="detail-item">
                    <Phone size={20} />
                    <div>
                      <span className="detail-label">Teléfono</span>
                      <span className="detail-value">{selectedPaciente.telefono}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="detail-section">
                <h3>Información Personal</h3>
                <div className="detail-grid">
                  <div className="detail-item">
                    <FileText size={20} />
                    <div>
                      <span className="detail-label">DNI</span>
                      <span className="detail-value">{selectedPaciente.dni}</span>
                    </div>
                  </div>
                  <div className="detail-item">
                    <Calendar size={20} />
                    <div>
                      <span className="detail-label">Fecha de Nacimiento</span>
                      <span className="detail-value">{formatDate(selectedPaciente.fecha_nacimiento)}</span>
                    </div>
                  </div>
                  <div className="detail-item">
                    <MapPin size={20} />
                    <div>
                      <span className="detail-label">Dirección</span>
                      <span className="detail-value">{selectedPaciente.direccion}</span>
                    </div>
                  </div>
                  <div className="detail-item">
                    <Calendar size={20} />
                    <div>
                      <span className="detail-label">Fecha de Registro</span>
                      <span className="detail-value">{formatDate(selectedPaciente.fecha_registro)}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </main>
  );
};

export default Patients;

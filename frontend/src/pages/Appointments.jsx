import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, User, Phone, Mail, FileText } from 'lucide-react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import ShinyText from '../components/ShinyText';
import './Appointments.css';

const Appointments = () => {
  const [step, setStep] = useState(1);
  const [tratamientos, setTratamientos] = useState([]);
  const [consultorios, setConsultorios] = useState([]);
  const [formData, setFormData] = useState({
    // Datos del paciente
    nombre: '',
    apellido: '',
    email: '',
    telefono: '',
    dni: '',
    fecha_nacimiento: '',
    direccion: '',
    // Datos de la cita
    consultorio: '',
    fecha_hora: '',
    motivo: '',
    tratamientos_ids: [],
  });

  useEffect(() => {
    fetchTratamientos();
    fetchConsultorios();
  }, []);

  const fetchTratamientos = async () => {
    try {
      const response = await axios.get('http://localhost:8000/api/tratamientos/');
      setTratamientos(response.data.results || response.data);
    } catch (error) {
      console.error(error);
      setTratamientos(mockTratamientos);
    }
  };

  const fetchConsultorios = async () => {
    try {
      const response = await axios.get('http://localhost:8000/api/consultorios/');
      setConsultorios(response.data.results || response.data);
    } catch (error) {
      console.error(error);
      setConsultorios(mockConsultorios);
    }
  };

  const mockTratamientos = [
    { id: 1, nombre: 'Limpieza Dental', precio: '80.00' },
    { id: 2, nombre: 'Ortodoncia', precio: '1500.00' },
    { id: 3, nombre: 'Blanqueamiento', precio: '400.00' },
    { id: 4, nombre: 'Implantes', precio: '2500.00' },
  ];

  const mockConsultorios = [
    { id: 1, numero: '101', nombre: 'Consultorio Principal', piso: 1, disponible: true },
    { id: 2, numero: '102', nombre: 'Consultorio de Ortodoncia', piso: 1, disponible: true },
    { id: 3, numero: '201', nombre: 'Consultorio de Cirugía', piso: 2, disponible: true },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleTratamientoToggle = (id) => {
    setFormData(prev => ({
      ...prev,
      tratamientos_ids: prev.tratamientos_ids.includes(id)
        ? prev.tratamientos_ids.filter(t => t !== id)
        : [...prev.tratamientos_ids, id]
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // Primero crear o buscar paciente
      const pacienteResponse = await axios.post('http://localhost:8000/api/pacientes/', {
        nombre: formData.nombre,
        apellido: formData.apellido,
        email: formData.email,
        telefono: formData.telefono,
        dni: formData.dni,
        fecha_nacimiento: formData.fecha_nacimiento,
        direccion: formData.direccion,
      });

      const pacienteId = pacienteResponse.data.id;

      // Luego crear la cita
      await axios.post('http://localhost:8000/api/citas/', {
        paciente: pacienteId,
        consultorio: formData.consultorio,
        fecha_hora: formData.fecha_hora,
        motivo: formData.motivo,
        tratamientos_ids: formData.tratamientos_ids,
        estado: 'pendiente',
      });

      toast.success('¡Cita agendada exitosamente! Te contactaremos pronto.');
      
      // Resetear formulario
      setFormData({
        nombre: '',
        apellido: '',
        email: '',
        telefono: '',
        dni: '',
        fecha_nacimiento: '',
        direccion: '',
        consultorio: '',
        fecha_hora: '',
        motivo: '',
        tratamientos_ids: [],
      });
      setStep(1);
    } catch (error) {
      console.error(error);
      toast.error('Error al agendar la cita. Por favor intenta nuevamente.');
    }
  };

  const nextStep = () => {
    if (step === 1 && (!formData.nombre || !formData.email || !formData.telefono)) {
      toast.warning('Por favor completa todos los campos requeridos');
      return;
    }
    if (step === 2 && formData.tratamientos_ids.length === 0) {
      toast.warning('Selecciona al menos un tratamiento');
      return;
    }
    setStep(step + 1);
  };

  const prevStep = () => setStep(step - 1);

  return (
    <main className="appointments-page">
      <section className="appointments-hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="page-title">
              <ShinyText className="large">Agenda tu Cita</ShinyText>
            </h1>
            <p className="page-subtitle">
              Completa el formulario y nos pondremos en contacto contigo
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="appointment-container">
            {/* Progress Steps */}
            <div className="progress-steps">
              <div className={`progress-step ${step >= 1 ? 'active' : ''}`}>
                <div className="step-number">1</div>
                <span>Datos Personales</span>
              </div>
              <div className="progress-line"></div>
              <div className={`progress-step ${step >= 2 ? 'active' : ''}`}>
                <div className="step-number">2</div>
                <span>Tratamientos</span>
              </div>
              <div className="progress-line"></div>
              <div className={`progress-step ${step >= 3 ? 'active' : ''}`}>
                <div className="step-number">3</div>
                <span>Fecha y Hora</span>
              </div>
            </div>

            <motion.form
              className="appointment-form glass-card"
              onSubmit={handleSubmit}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              {/* Step 1: Datos Personales */}
              {step === 1 && (
                <motion.div
                  className="form-step"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <h2 className="form-title">Datos Personales</h2>
                  
                  <div className="form-row">
                    <div className="form-group">
                      <label>
                        <User size={18} />
                        Nombre *
                      </label>
                      <input
                        type="text"
                        name="nombre"
                        value={formData.nombre}
                        onChange={handleChange}
                        required
                        placeholder="Tu nombre"
                      />
                    </div>

                    <div className="form-group">
                      <label>
                        <User size={18} />
                        Apellido *
                      </label>
                      <input
                        type="text"
                        name="apellido"
                        value={formData.apellido}
                        onChange={handleChange}
                        required
                        placeholder="Tu apellido"
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>
                        <Mail size={18} />
                        Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="correo@ejemplo.com"
                      />
                    </div>

                    <div className="form-group">
                      <label>
                        <Phone size={18} />
                        Teléfono *
                      </label>
                      <input
                        type="tel"
                        name="telefono"
                        value={formData.telefono}
                        onChange={handleChange}
                        required
                        placeholder="+51 987 654 321"
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>
                        <FileText size={18} />
                        DNI *
                      </label>
                      <input
                        type="text"
                        name="dni"
                        value={formData.dni}
                        onChange={handleChange}
                        required
                        placeholder="12345678"
                        maxLength="8"
                      />
                    </div>

                    <div className="form-group">
                      <label>
                        <Calendar size={18} />
                        Fecha de Nacimiento *
                      </label>
                      <input
                        type="date"
                        name="fecha_nacimiento"
                        value={formData.fecha_nacimiento}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label>
                      <MapPin size={18} />
                      Dirección
                    </label>
                    <textarea
                      name="direccion"
                      value={formData.direccion}
                      onChange={handleChange}
                      rows="3"
                      placeholder="Tu dirección completa"
                    />
                  </div>
                </motion.div>
              )}

              {/* Step 2: Tratamientos */}
              {step === 2 && (
                <motion.div
                  className="form-step"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <h2 className="form-title">Selecciona los Tratamientos</h2>
                  
                  <div className="tratamientos-grid">
                    {tratamientos.map(tratamiento => (
                      <div
                        key={tratamiento.id}
                        className={`tratamiento-card ${
                          formData.tratamientos_ids.includes(tratamiento.id) ? 'selected' : ''
                        }`}
                        onClick={() => handleTratamientoToggle(tratamiento.id)}
                      >
                        <div className="tratamiento-header">
                          <h3>{tratamiento.nombre}</h3>
                          <div className="tratamiento-check">
                            {formData.tratamientos_ids.includes(tratamiento.id) && '✓'}
                          </div>
                        </div>
                        <p className="tratamiento-price">S/. {parseFloat(tratamiento.precio).toFixed(2)}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Step 3: Fecha y Hora */}
              {step === 3 && (
                <motion.div
                  className="form-step"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <h2 className="form-title">Fecha y Detalles</h2>

                  <div className="form-group">
                    <label>
                      <MapPin size={18} />
                      Consultorio *
                    </label>
                    <select
                      name="consultorio"
                      value={formData.consultorio}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Selecciona un consultorio</option>
                      {consultorios.filter(c => c.disponible).map(consultorio => (
                        <option key={consultorio.id} value={consultorio.id}>
                          {consultorio.numero} - {consultorio.nombre} (Piso {consultorio.piso})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label>
                      <Calendar size={18} />
                      Fecha y Hora *
                    </label>
                    <input
                      type="datetime-local"
                      name="fecha_hora"
                      value={formData.fecha_hora}
                      onChange={handleChange}
                      required
                      min={new Date().toISOString().slice(0, 16)}
                    />
                  </div>

                  <div className="form-group">
                    <label>
                      <FileText size={18} />
                      Motivo de la Consulta *
                    </label>
                    <textarea
                      name="motivo"
                      value={formData.motivo}
                      onChange={handleChange}
                      rows="4"
                      required
                      placeholder="Describe brevemente el motivo de tu visita..."
                    />
                  </div>

                  <div className="appointment-summary card">
                    <h3>Resumen de tu Cita</h3>
                    <div className="summary-item">
                      <strong>Paciente:</strong> {formData.nombre} {formData.apellido}
                    </div>
                    <div className="summary-item">
                      <strong>Tratamientos:</strong>
                      <ul>
                        {formData.tratamientos_ids.map(id => {
                          const tratamiento = tratamientos.find(t => t.id === id);
                          return tratamiento && <li key={id}>{tratamiento.nombre}</li>;
                        })}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Navigation Buttons */}
              <div className="form-actions">
                {step > 1 && (
                  <button type="button" className="btn btn-secondary" onClick={prevStep}>
                    Anterior
                  </button>
                )}
                
                {step < 3 ? (
                  <button type="button" className="btn btn-primary" onClick={nextStep}>
                    Siguiente
                  </button>
                ) : (
                  <button type="submit" className="btn btn-accent">
                    Confirmar Cita
                  </button>
                )}
              </div>
            </motion.form>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Appointments;

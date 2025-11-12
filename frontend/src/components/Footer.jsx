import { Mail, Phone, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3 className="footer-title">Dental Premium</h3>
            <p className="footer-description">
              Tu sonrisa es nuestra pasión. Ofrecemos servicios dentales de primera clase
              con tecnología de vanguardia y un equipo profesional dedicado.
            </p>
            <div className="footer-social">
              <a href="#" className="social-link" aria-label="Facebook">
                <Facebook size={20} />
              </a>
              <a href="#" className="social-link" aria-label="Instagram">
                <Instagram size={20} />
              </a>
              <a href="#" className="social-link" aria-label="Twitter">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          <div className="footer-section">
            <h4 className="footer-subtitle">Contacto</h4>
            <ul className="footer-links">
              <li>
                <Phone size={18} />
                <span>+51 987 654 321</span>
              </li>
              <li>
                <Mail size={18} />
                <span>info@dentalpremium.com</span>
              </li>
              <li>
                <MapPin size={18} />
                <span>Av. Principal 123, Lima, Perú</span>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-subtitle">Horarios</h4>
            <ul className="footer-schedule">
              <li>
                <span>Lunes - Viernes</span>
                <span>9:00 AM - 7:00 PM</span>
              </li>
              <li>
                <span>Sábados</span>
                <span>9:00 AM - 2:00 PM</span>
              </li>
              <li>
                <span>Domingos</span>
                <span>Cerrado</span>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-subtitle">Enlaces Rápidos</h4>
            <ul className="footer-links-list">
              <li><a href="/">Inicio</a></li>
              <li><a href="/services">Servicios</a></li>
              <li><a href="/appointments">Agendar Cita</a></li>
              <li><a href="/patients">Pacientes</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Dental Premium. Todos los derechos reservados.</p>
          <p className="footer-love">
            Hecho con <span className="heart">❤️</span> para tu mejor sonrisa
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

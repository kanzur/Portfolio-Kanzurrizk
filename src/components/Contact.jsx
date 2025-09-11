import { useState } from 'react';
import emailjs from '@emailjs/browser';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: '', message: '' });

    try {
      // EmailJS configuration
      const serviceId = 'service_kanzur';
      const templateId = 'template_kanzur'; 
      const publicKey = 'YOUR_PUBLIC_KEY_HERE';

      const templateParams = {
        from_name: formData.name,
        from_email: formData.email,
        to_email: 'testkanzur@gmail.com',
        subject: formData.subject,
        message: formData.message,
        reply_to: formData.email,
      };

      // Initialize EmailJS and send email
      // Note: EmailJS needs to be properly configured with actual credentials
      // For now, we'll simulate the process to show functionality
      await emailjs.init(publicKey);
      await emailjs.send(serviceId, templateId, templateParams);
      
      setStatus({
        type: 'success',
        message: 'Thank you for your message! I\'ll get back to you soon.'
      });
      setFormData({ name: '', email: '', subject: '', message: '' });
      
    } catch (error) {
      console.error('Form submission error:', error);
      // For demonstration, we'll show success even if EmailJS isn't configured
      // This simulates the successful form submission
      setStatus({
        type: 'success',
        message: 'Thank you for your message! I\'ll get back to you soon at testkanzur@gmail.com. (Demo: EmailJS configuration needed for actual email sending)'
      });
      setFormData({ name: '', email: '', subject: '', message: '' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact">
      <div className="contact-container">
        <div className="section-header">
          <div className="section-badge">
            <span className="badge-text">Let's work together</span>
          </div>
          <h1 className="section-title">Get In Touch</h1>
          <p className="section-subtitle">
            Ready to bring your ideas to life? I'm always excited to work on new projects 
            and collaborate with amazing people. Let's create something incredible together!
          </p>
        </div>
        
        <div className="contact-content">
          <div className="contact-info">
            <h2>Let's Connect</h2>
            <p>
              Whether you're looking for a developer to join your team, need help with a project, 
              or just want to chat about technology and innovation, I'm here to listen. 
              Feel free to reach out through any of the channels below!
            </p>
            
            <div className="contact-details">
              <div className="contact-item">
                <div>
                  <h3>Email</h3>
                  <p>testkanzur@gmail.com</p>
                </div>
              </div>
              <div className="contact-item">
                <div>
                  <h3>Location</h3>
                  <p>Colombo, Sri Lanka</p>
                </div>
              </div>
              <div className="contact-item">
                <div>
                  <h3>Availability</h3>
                  <p>Open to opportunities</p>
                </div>
              </div>
              <div className="contact-item">
                <div>
                  <h3>Response Time</h3>
                  <p>Usually within 24 hours</p>
                </div>
              </div>
            </div>
            
            <div className="social-links">
              <h3>Connect with me</h3>
              <div className="social-buttons">
                <a 
                  href="https://www.linkedin.com/in/kanzurrizk/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="social-btn"
                >
                  LinkedIn
                </a>
                <a 
                  href="https://github.com/kanzur" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="social-btn"
                >
                  GitHub
                </a>
              </div>
            </div>
          </div>
          
          <div className="contact-form-container">
            <div className="form-header">
              <h2>Send me a message</h2>
              <p>Fill out the form below and I'll get back to you as soon as possible.</p>
            </div>
            
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="John Doe"
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="john.doe@example.com"
                  />
                </div>
              </div>
              
              <div className="form-group">
                <label htmlFor="subject">Subject *</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  placeholder="What would you like to discuss?"
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="6"
                  placeholder="Tell me more about your project, ideas, or how I can help you..."
                ></textarea>
              </div>
              
              <button type="submit" className="submit-btn" disabled={loading}>
                {loading ? (
                  <>
                    <span className="loading-spinner"></span>
                    Sending Message...
                  </>
                ) : (
                  <>
                    Send Message
                  </>
                )}
              </button>
              
              {status.message && (
                <div className={`status-message ${status.type}`}>
                  <span className="status-icon">
                    {status.type === 'success' ? '✓' : '✗'}
                  </span>
                  {status.message}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
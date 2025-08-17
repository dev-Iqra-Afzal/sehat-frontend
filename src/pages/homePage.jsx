"use client"
import "./homePage.css"
import { Link } from "react-router-dom"
import { useUser } from "../contexts/UserContext"; // <-- your UserContext
import ChatBox from "./chatbot"; 


import { useState, useEffect, useRef } from "react"
import {
  Heart,
  Hospital,
  Droplets,
  Users,
  ArrowRight,
  Play,
  Star,
  MapPin,
  Clock,
  Shield,
  Zap,
  Globe,
  Phone,
  Activity,
  Brain,
  Eye,
  Sparkles,
  Rocket,
  Crown,
  Diamond,
  Flame,
  Bell,
} from "lucide-react"



export default function UltraHomepage() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isVisible, setIsVisible] = useState(false)
  const [activeFeature, setActiveFeature] = useState(0)
  const [scrollY, setScrollY] = useState(0)
  const heroRef = useRef(null)
  const [particles, setParticles] = useState([])
  const { user } = useUser(); // get logged-in user
  const [showChat, setShowChat] = useState(false);

  useEffect(() => {
    setIsVisible(true)

    // Generate particles
    const newParticles = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      size: Math.random() * 4 + 1,
      speed: Math.random() * 2 + 0.5,
    }))
    setParticles(newParticles)

    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    const handleScroll = () => {
      setScrollY(window.scrollY)
    }

    const interval = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % 6)
    }, 4000)

    window.addEventListener("mousemove", handleMouseMove)
    window.addEventListener("scroll", handleScroll)

    return () => {
      clearInterval(interval)
      window.removeEventListener("mousemove", handleMouseMove)
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  const testimonials = [
    {
      name: "Dr. Elena Rodriguez",
      role: "Chief of Cardiology",
      image: "/caring-doctor.png",
      content: "Sehat's AI has revolutionized our patient care. It's like having a crystal ball for healthcare.",
      rating: 5,
      verified: true,
    },
    {
      name: "Marcus Chen",
      role: "Emergency Patient",
      image: "/patient-consultation.png",
      content:
        "Found the perfect specialist in 30 seconds. This app literally saved my life during a cardiac emergency.",
      rating: 5,
      verified: true,
    },
    {
      name: "Sarah Al-Mahmoud",
      role: "Blood Donor Champion",
      image: "/donor-heart-hands.png",
      content: "The quantum blood network helped me save 47 lives this year. The future of healthcare is here.",
      rating: 5,
      verified: true,
    },
  ]

  return (
    <div className="ultra-homepage">
      {/* Interactive Cursor */}
      <div
        className="cursor-glow"
        style={{
          left: mousePosition.x - 25,
          top: mousePosition.y - 25,
        }}
      />

      {/* Floating Particles */}
      <div className="particles-container">
        {particles.map((particle) => (
          <div
            key={particle.id}
            className="particle"
            style={{
              left: particle.x,
              top: particle.y,
              width: particle.size,
              height: particle.size,
              animationDuration: `${particle.speed}s`,
            }}
          />
        ))}
      </div>

      {/* Ultra Navigation */}
      <nav className="ultra-nav">
        <div className="nav-blur-bg" />
        <div className="ultra-nav-content">
          <div className="ultra-logo">
            <div className="logo-orb">
              <Heart className="w-6 h-6" />
              <div className="orb-pulse" />
            </div>
            <span className="logo-text">
              SEHAT
              <span className="logo-version">1.0</span>
            </span>
          </div>

          <div className="ultra-nav-links">
            <Link to="/hospitals" className="ultra-nav-link">
                <Hospital className="w-4 h-4" />
                Nearest Hospitals
            </Link>
            <Link to="/blood" className="ultra-nav-link">
              <Droplets className="w-4 h-4" />
              Blood Sources
            </Link>
            <Link to="/ngo" className="ultra-nav-link">
              <Users className="w-4 h-4" />
              NGO Centers
            </Link>
            {user?.role === "hospital_professional" && (
            <Link to="/resource" className="ultra-nav-link">
              <Brain className="w-4 h-4" />
              Manage Resources
            </Link>
            )}
            <Link to="/support" className="ultra-nav-link">
              <Rocket className="w-4 h-4" />
              Get Support
            </Link>
            <Link to="/notifications" className="ultra-nav-link">
              <Bell className="w-4 h-4" />
              Your Notifications
            </Link>
          </div>

          <div className="ultra-nav-actions">
            {/* <Link to="/auth" className="ultra-btn secondary">
              <Eye className="w-4 h-4" />
               Login
            </Link> */}
              {user ? (
                // Show Logout if user is logged in
                // Show Login if no user
                <Link to="/auth" className="ultra-btn secondary">
                  <Eye className="w-4 h-4" />
                  Logout
                </Link>
              ) : (
                // Show Login if no user
                <Link to="/auth" className="ultra-btn secondary">
                  <Eye className="w-4 h-4" />
                  Login
                </Link>
              )}

            <button
              className="ultra-btn primary"
              onClick={() => setShowChat(true)}
            >
              <Sparkles className="w-4 h-4" />
              Ask AI
            </button>

          </div>
        </div>
      </nav>

      {/* Revolutionary Hero Section */}
      <section className="ultra-hero" ref={heroRef}>
        <div className="hero-matrix-bg">
          <div className="matrix-grid" />
          <div className="matrix-particles" />
          <div className="matrix-waves" />
        </div>

        <div className="ultra-hero-content">
          <div className="hero-left">
            <div className="hero-badge">
              <Crown className="w-4 h-4" />
              <span>The Future of Healthcare</span>
              <div className="badge-glow" />
            </div>

            <h1 className={`ultra-hero-title ${isVisible ? "animate-in" : ""}`}>
              <span className="title-line">Healthcare</span>
              <span className="title-line accent">Reimagined</span>
              <span className="title-line">with AI</span>
            </h1>

            <p className={`ultra-hero-description ${isVisible ? "animate-in delay-1" : ""}`}>
              Experience the next evolution of healthcare with our quantum-powered platform. AI-driven insights,
              real-time global connectivity, and predictive health management that adapts to your unique needs.
            </p>

            <div className={`ultra-hero-actions ${isVisible ? "animate-in delay-2" : ""}`}>
              <button className="ultra-hero-btn primary">
                <Rocket className="w-5 h-5" />
                <a 
                href="https://www.healthline.com/" 
                target="_blank" 
                rel="noopener noreferrer" 
                style={{ color: 'white' }}
              >
                Read About Health
              </a>
                <div className="btn-particles" />
              </button>
              <button className="ultra-hero-btn secondary">
                <Play className="w-5 h-5" />
                <span>Neural Demo</span>
                <div className="btn-hologram" />
              </button>
            </div>

            <div className={`ultra-stats ${isVisible ? "animate-in delay-3" : ""}`}>
              <div className="stat-card">
                <div className="stat-icon">
                  <Activity className="w-6 h-6" />
                </div>
                <div className="stat-content">
                  <div className="stat-number">2.5M+</div>
                  <div className="stat-label">Lives Enhanced</div>
                </div>
                <div className="stat-pulse" />
              </div>
              <div className="stat-card">
                <div className="stat-icon">
                  <Globe className="w-6 h-6" />
                </div>
                <div className="stat-content">
                  <div className="stat-number">150+</div>
                  <div className="stat-label">Countries</div>
                </div>
                <div className="stat-pulse" />
              </div>
              <div className="stat-card">
                <div className="stat-icon">
                  <Zap className="w-6 h-6" />
                </div>
                <div className="stat-content">
                  <div className="stat-number">99.9%</div>
                  <div className="stat-label">AI Accuracy</div>
                </div>
                <div className="stat-pulse" />
              </div>
            </div>
          </div>

          <div className={`hero-right ${isVisible ? "animate-in delay-1" : ""}`}>
            <div className="holographic-display">
              <div className="holo-frame">
                <div className="holo-content">
                  <div className="health-dashboard">
                    <div className="dashboard-header">
                      <div className="status-indicator active" />
                      <span>Neural Health Monitor</span>
                      <Diamond className="w-4 h-4" />
                    </div>

                    <div className="vital-signs">
                      <div className="vital-card">
                        <Heart className="w-5 h-5 text-red-500" />
                        <div className="vital-data">
                          <Heart  className="vital-value"/>
                          <span className="vital-unit">Save it</span>
                        </div>
                        <div className="vital-wave" />
                      </div>

                      <div className="vital-card">
                        <Activity className="w-5 h-5 text-blue-500" />
                        <div className="vital-data">
                          <Brain className="vital-value"/>
                          <span className="vital-unit">Use it</span>
                        </div>
                        <div className="vital-wave" />
                      </div>
                    </div>

                    <div className="ai-insights">
                      <div className="insight-item">
                        <Brain className="w-4 h-4" />
                        <span>Our Search Result: 95/100</span>
                      </div>
                      <div className="insight-item">
                        <Shield className="w-4 h-4" />
                        <span>Risk Assessment: Low</span>
                      </div>
                    </div>

                    <div className="quick-actions-grid">
                      <button className="quick-action-btn">
                        <Hospital className="w-4 h-4" />
                        Find Hospital
                      </button>
                      <button className="quick-action-btn">
                        <Droplets className="w-4 h-4" />
                        Blood Bank
                      </button>
                      <button className="quick-action-btn">
                        <Phone className="w-4 h-4" />
                        Emergency
                      </button>
                      <button className="quick-action-btn">
                        <Brain className="w-4 h-4" />
                        AI Consult
                      </button>
                    </div>
                  </div>
                </div>
                <div className="holo-glow" />
              </div>

              {/* Floating Data Cards */}
              <div className="floating-data-cards">
                <div className="data-card card-1">
                  <MapPin className="w-3 h-3" />
                  <span>get hospitals nearby</span>
                  <div className="card-glow" />
                </div>
                <div className="data-card card-2">
                  <Clock className="w-3 h-3" />
                  <span> Save precious time </span>
                  <div className="card-glow" />
                </div>
                <div className="data-card card-3">
                  <Flame className="w-3 h-3" />
                  <span>Your Health: Our priority</span>
                  <div className="card-glow" />
                </div>
                <div className="data-card card-4">
                  <Star className="w-3 h-3" />
                  <span>Premium member</span>
                  <div className="card-glow" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Neural Testimonials */}
      <section className="neural-testimonials">
        <div className="neural-bg">
          <div className="neural-network" />
          <div className="neural-synapses" />
        </div>

        <div className="section-container">
          <div className="neural-header">
            <h2 className="neural-title">Trusted by Healthcare Pioneers</h2>
            <p className="neural-description">
              Join the revolution of healthcare professionals and patients who've experienced the future
            </p>
          </div>

          <div className="testimonials-neural-grid">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="neural-testimonial-card">
                <div className="testimonial-hologram" />
                <div className="testimonial-energy" />

                <div className="testimonial-header">
                  <div className="testimonial-avatar">
                    <img src={testimonial.image || "/placeholder.svg"} alt={testimonial.name} />
                    <div className="avatar-glow" />
                    {testimonial.verified && (
                      <div className="verified-badge">
                        <Shield className="w-3 h-3" />
                      </div>
                    )}
                  </div>

                  <div className="testimonial-info">
                    <div className="testimonial-name">{testimonial.name}</div>
                    <div className="testimonial-role">{testimonial.role}</div>
                    <div className="testimonial-stars">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                  </div>
                </div>

                <div className="testimonial-content">
                  <p className="testimonial-text">"{testimonial.content}"</p>
                </div>

                <div className="testimonial-footer">
                  <div className="testimonial-badge">Verified Review</div>
                  <div className="testimonial-date">2024</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ultra Footer */}
      <footer className="ultra-footer">
        <div className="footer-matrix" />
        <div className="section-container">
          <div className="ultra-footer-content">
            <div className="footer-brand-ultra">
              <div className="footer-logo-ultra">
                <div className="logo-orb-footer">
                  <Heart className="w-8 h-8" />
                  <div className="orb-pulse-footer" />
                </div>
                <div className="logo-text-footer">
                  <span className="logo-name">SEHAT</span>
                  <span className="logo-tagline">Healthcare Reimagined</span>
                </div>
              </div>
              <p className="footer-description-ultra">
                Pioneering the future of healthcare with AI-powered solutions, quantum-speed processing, and global
                connectivity.
              </p>
            </div>

            <div className="footer-links-ultra">
              <div className="footer-column-ultra">
                <h4 className="footer-title-ultra">Platform</h4>
                <Link to="/hospitals" className="footer-link-ultra">
                  AI Hospitals
                </Link>
                <Link to="/blood" className="footer-link-ultra">
                  Blood Network
                </Link>
                <Link to="/ngo" className="footer-link-ultra">
                  NGO Ecosystem
                </Link>
                <Link to="/resource" className="footer-link-ultra">
                  Neural Resources
                </Link>
              </div>
              <div className="footer-column-ultra">
                <h4 className="footer-title-ultra">Support</h4>
                <a href="#" className="footer-link-ultra">
                  Quantum Help
                </a>
                <a href="#" className="footer-link-ultra">
                  AI Assistant
                </a>
                <a href="#" className="footer-link-ultra">
                  Emergency Portal
                </a>
                <a href="#" className="footer-link-ultra">
                  Neural Notifications
                </a>
              </div>
              <div className="footer-column-ultra">
                <h4 className="footer-title-ultra">Innovation</h4>
                <a href="#" className="footer-link-ultra">
                  Research Lab
                </a>
                <a href="#" className="footer-link-ultra">
                  AI Development
                </a>
                <a href="#" className="footer-link-ultra">
                  Quantum Computing
                </a>
                <a href="#" className="footer-link-ultra">
                  Future Vision
                </a>
              </div>
            </div>
          </div>

          <div className="ultra-footer-bottom">
            <div className="footer-copyright">
              <span>&copy; 2024 Sehat 1.0. Revolutionizing Healthcare.</span>
            </div>
            <div className="footer-social-ultra">
              <span>Experience the Future of Health</span>
              <div className="social-glow" />
            </div>
          </div>
        </div>
      </footer>

        {/* Place at bottom of the JSX, before closing main div */}
      {showChat && <ChatBox onClose={() => setShowChat(false)} />}
    </div>
  )
}
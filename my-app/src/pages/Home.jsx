import { Button, Card, Row, Col } from "antd";
import { useNavigate } from "react-router-dom";
import { ArrowRightOutlined, CheckCircleOutlined, BarChartOutlined, RocketOutlined } from "@ant-design/icons";
import "./Home.css";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      {/* Hero Section */}
      <div className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">NexTask</h1>
          <p className="hero-subtitle">Gestiona tus tareas de forma inteligente y eficiente</p>
          <p className="hero-description">"Conecta tus ideas con tus acciones. Gestión de tareas fluida, rápida y visual."</p>
          
          <div className="hero-buttons">
            <Button 
              type="primary" 
              size="large" 
              onClick={() => navigate("/actividades")} 
              icon={<ArrowRightOutlined />}
              className="btn-primary"
            >
              Comenzar Ahora
            </Button>
            <Button 
              size="large" 
              onClick={() => navigate("/estadisticas")} 
              icon={<BarChartOutlined />}
              className="btn-secondary"
            >
              Ver Estadísticas
            </Button>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="features-section">
        <h2 className="section-title">¿Por qué elegir NexTask?</h2>
        <Row gutter={[32, 32]} className="features-grid">
          <Col xs={24} sm={12} lg={8}>
            <Card className="feature-card" bordered={false}>
              <CheckCircleOutlined className="feature-icon icon-blue" />
              <h3>Tareas Inteligentes</h3>
              <p>Crea, organiza y completa tus tareas con prioridades personalizadas.</p>
            </Card>
          </Col>
          <Col xs={24} sm={12} lg={8}>
            <Card className="feature-card" bordered={false}>
              <BarChartOutlined className="feature-icon icon-purple" />
              <h3>Análisis Detallado</h3>
              <p>Visualiza tu productividad en tiempo real con gráficos avanzados.</p>
            </Card>
          </Col>
          <Col xs={24} sm={12} lg={8}>
            <Card className="feature-card" bordered={false}>
              <RocketOutlined className="feature-icon icon-pink" />
              <h3>Interfaz Moderna</h3>
              <p>Diseño limpio e intuitivo para mejor experiencia.</p>
            </Card>
          </Col>
        </Row>
      </div>

      {/* Floating shapes */}
      <div className="floating-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
      </div>
    </div>
  );
}

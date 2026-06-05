import { useState, useEffect } from "react";
import { Input, Select, Button, Card, Row, Col, Empty, Spin, Space, Tag, Popconfirm, message } from "antd";
import { CheckCircleOutlined, DeleteOutlined, PlusOutlined } from "@ant-design/icons";
import api from "../services/services";
import "../styless/Actividades.css";

export default function Actividades() {
  const [tarea, setTarea] = useState("");
  const [prioridad, setPrioridad] = useState("Alta");
  const [lista, setLista] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    cargarTareas();
  }, []);

  const cargarTareas = async () => {
    setLoading(true);
    try {
      const res = await api.get("/actividades");
      setLista(res.data);
    } catch (err) {
      console.error("Error cargando tareas:", err);
      message.error("Error al cargar las tareas");
    } finally {
      setLoading(false);
    }
  };

  const agregarTarea = async () => {
    if (!tarea.trim()) {
      message.warning("Por favor ingresa una tarea");
      return;
    }
    try {
      await api.post("/actividades", { nombre: tarea, prioridad });
      message.success("Tarea agregada exitosamente");
      await cargarTareas();
      setTarea("");
      setPrioridad("Alta");
    } catch (err) {
      message.error("Error al agregar la tarea");
    }
  };

  const completarTarea = async (id, completado) => {
    if (completado) return;
    try {
      await api.patch(`/actividades/${id}/completar`);
      message.success("Tarea completada");
      await cargarTareas();
    } catch (err) {
      message.error("Error al completar la tarea");
    }
  };

  const eliminarTarea = async (id) => {
    try {
      await api.delete(`/actividades/${id}`);
      message.success("Tarea eliminada");
      await cargarTareas();
    } catch (err) {
      message.error("Error al eliminar la tarea");
    }
  };

  const getPriorityColor = (prioridad) => {
    switch (prioridad) {
      case "Alta":
        return "#ff4d4f";
      case "Media":
        return "#faad14";
      case "Baja":
        return "#52c41a";
      default:
        return "#1890ff";
    }
  };

  const getStatusIcon = (completado) => {
    if (completado) return <CheckCircleOutlined className="check-icon" />;
    return null;
  };

  const estadisticas = {
    total: lista.length,
    completadas: lista.filter((t) => t.completado).length,
    pendientes: lista.filter((t) => !t.completado).length,
  };

  return (
    <div className="actividades-wrapper">
      {/* Header con estadísticas */}
      <div className="actividades-header">
        <h1 className="actividades-title">Mis Tareas</h1>
        <Row gutter={[16, 16]} className="stats-grid">
          <Col xs={8} sm={6} lg={4}>
            <Card className="stat-card" bordered={false}>
              <div className="stat-number">{estadisticas.total}</div>
              <div className="stat-label">Total</div>
            </Card>
          </Col>
          <Col xs={8} sm={6} lg={4}>
            <Card className="stat-card" bordered={false}>
              <div className="stat-number">{estadisticas.completadas}</div>
              <div className="stat-label">Completadas</div>
            </Card>
          </Col>
          <Col xs={8} sm={6} lg={4}>
            <Card className="stat-card" bordered={false}>
              <div className="stat-number">{estadisticas.pendientes}</div>
              <div className="stat-label">Pendientes</div>
            </Card>
          </Col>
        </Row>
      </div>

      {/* Formulario para agregar tareas */}
      <Card className="form-card" bordered={false}>
        <h2 className="form-title">Agregar Nueva Tarea</h2>
        <Row gutter={[16, 16]} align="middle">
          <Col xs={24} sm={24} md={12} lg={14}>
            <Input
              size="large"
              placeholder="¿Qué necesitas hacer?"
              value={tarea}
              onChange={(e) => setTarea(e.target.value)}
              onPressEnter={agregarTarea}
              className="input-tarea"
            />
          </Col>
          <Col xs={24} sm={12} md={6} lg={5}>
            <Select
              size="large"
              value={prioridad}
              onChange={(value) => setPrioridad(value)}
              className="select-prioridad"
              style={{ width: "100%" }}
            >
              <Select.Option value="Alta">Alta</Select.Option>
              <Select.Option value="Media">Media</Select.Option>
              <Select.Option value="Baja">Baja</Select.Option>
            </Select>
          </Col>
          <Col xs={24} sm={12} md={6} lg={5}>
            <Button
              type="primary"
              size="large"
              block
              onClick={agregarTarea}
              icon={<PlusOutlined />}
              className="btn-agregar"
            >
              Agregar
            </Button>
          </Col>
        </Row>
      </Card>

      {/* Lista de tareas */}
      <div className="tareas-section">
        <h2 className="section-title">Tus Tareas</h2>

        {loading ? (
          <div className="loading-container">
            <Spin size="large" />
          </div>
        ) : lista.length === 0 ? (
          <Empty
            description="No hay tareas"
            style={{ marginTop: 60, marginBottom: 60 }}
          />
        ) : (
          <Row gutter={[16, 16]}>
            {lista.map((item) => (
              <Col xs={24} key={item.id}>
                <Card
                  className={`tarea-card ${item.completado ? "completada" : ""}`}
                  bordered={false}
                >
                  <Row align="middle" gutter={[16, 0]}>
                    <Col flex="auto">
                      <Space direction="vertical" style={{ width: "100%" }} size={8}>
                        <div className="tarea-content">
                          {getStatusIcon(item.completado)}
                          <span className={`tarea-nombre ${item.completado ? "completada" : ""}`}>
                            {item.nombre}
                          </span>
                        </div>
                        <Tag color={getPriorityColor(item.prioridad)} className="prioridad-tag">
                          Prioridad: {item.prioridad}
                        </Tag>
                      </Space>
                    </Col>
                    <Col>
                      <Space>
                        <Button
                          type={item.completado ? "default" : "primary"}
                          icon={<CheckCircleOutlined />}
                          onClick={() => completarTarea(item.id, item.completado)}
                          disabled={item.completado}
                        >
                          {item.completado ? "Completada" : "Completar"}
                        </Button>
                        <Popconfirm
                          title="Eliminar tarea"
                          description="¿Estás seguro de que deseas eliminar esta tarea?"
                          onConfirm={() => eliminarTarea(item.id)}
                          okText="Sí"
                          cancelText="No"
                        >
                          <Button danger icon={<DeleteOutlined />}>
                            Eliminar
                          </Button>
                        </Popconfirm>
                      </Space>
                    </Col>
                  </Row>
                </Card>
              </Col>
            ))}
          </Row>
        )}
      </div>
    </div>
  );
}


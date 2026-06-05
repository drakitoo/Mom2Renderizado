import { Card, Row, Col, Spin, Alert, Progress } from "antd";
import { Line, Pie, Column } from "@ant-design/charts";
import { useState, useEffect } from "react";
import { CheckCircleOutlined, ClockCircleOutlined, FileTextOutlined } from "@ant-design/icons";
import api from "../services/services";
import "../styless/Estadisticas.css";

export default function Estadisticas() {
  const [tareas, setTareas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const cargarTareas = async () => {
    try {
      setError(null);
      const res = await api.get("/actividades");
      setTareas(res.data);
    } catch (err) {
      console.error("Error cargando tareas:", err);
      setError("Error al cargar las estadísticas");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargarTareas();
    const intervalo = setInterval(cargarTareas, 5000);
    return () => clearInterval(intervalo);
  }, []);

  const total = tareas.length;
  const completadas = tareas.filter((t) => t.completado).length;
  const pendientes = total - completadas;
  const porcentajeCompletadas = total > 0 ? (completadas / total * 100).toFixed(1) : 0;

  // Datos para gráfico de pastel
  const dataPie = [
    { type: "Completadas", value: completadas, color: "#d4af37" },
    { type: "Pendientes", value: pendientes, color: "#6495ed" },
  ];

  // Configuración del gráfico Pie
  const configPie = {
    data: dataPie,
    angleField: "value",
    colorField: "type",
    radius: 0.8,
    innerRadius: 0.6,
    label: {
      type: "spider",
      labelHeight: 28,
      content: "{name}\n{percentage}",
      style: {
        fontSize: 14,
        fontWeight: "bold",
        fill: "#ffffff",
      },
    },
    interactions: [{ type: "pie-legend-active" }],
    color: ["#d4af37", "#6495ed"],
    statistic: {
      title: {
        offsetY: 8,
        content: "Progreso",
        style: { fontSize: "18px", fontWeight: "bold", color: "#ffffff" },
      },
      content: {
        offsetY: 4,
        style: { fontSize: "28px", fontWeight: "bold", color: "#d4af37" },
        content: `${porcentajeCompletadas}%`,
      },
    },
  };

  // Datos para gráfico de columnas
  const priorityData = tareas.reduce((acc, tarea) => {
    const existing = acc.find(item => item.priority === tarea.prioridad);
    if (existing) {
      existing.count++;
      if (tarea.completado) existing.completed++;
    } else {
      acc.push({
        priority: tarea.prioridad,
        count: 1,
        completed: tarea.completado ? 1 : 0
      });
    }
    return acc;
  }, []);

  const configColumn = {
    data: priorityData,
    xField: "priority",
    yField: "count",
    seriesField: "priority",
    color: ["#d4af37", "#6495ed", "#f093fb"],
    label: {
      position: "top",
      style: { fill: "#ffffff", fontSize: 12, fontWeight: "bold" },
    },
    xAxis: {
      label: { autoHide: true, autoRotate: false, style: { fill: "#a0a0a0" } },
    },
    yAxis: {
      label: { style: { fill: "#a0a0a0" } },
      grid: { line: { style: { stroke: "rgba(255,255,255,0.1)" } } },
    },
    columnStyle: {
      radius: [8, 8, 0, 0],
    },
  };

  return (
    <div className="estadisticas-wrapper">
      <div className="estadisticas-header">
        <h1 className="estadisticas-title">Estadísticas de Tareas</h1>
        <p className="estadisticas-subtitle">Monitorea tu productividad y progreso</p>
      </div>

      {error && (
        <Alert
          message={error}
          type="error"
          showIcon
          style={{ marginBottom: "30px", maxWidth: "1200px", margin: "0 auto 30px" }}
        />
      )}

      {loading ? (
        <div className="loading-container">
          <Spin size="large" />
        </div>
      ) : (
        <>
          {/* Tarjetas de estadísticas principales */}
          <Row gutter={[24, 24]} className="stats-cards-row">
            <Col xs={24} sm={12} lg={8}>
              <div className="stat-box">
                <div className="stat-icon total">
                  <FileTextOutlined />
                </div>
                <div className="stat-content">
                  <div className="stat-label">Total de Tareas</div>
                  <div className="stat-value">{total}</div>
                </div>
              </div>
            </Col>

            <Col xs={24} sm={12} lg={8}>
              <div className="stat-box">
                <div className="stat-icon completed">
                  <CheckCircleOutlined />
                </div>
                <div className="stat-content">
                  <div className="stat-label">Completadas</div>
                  <div className="stat-value">{completadas}</div>
                  <div className="stat-subtext">{porcentajeCompletadas}%</div>
                </div>
              </div>
            </Col>

            <Col xs={24} sm={12} lg={8}>
              <div className="stat-box">
                <div className="stat-icon pending">
                  <ClockCircleOutlined />
                </div>
                <div className="stat-content">
                  <div className="stat-label">Pendientes</div>
                  <div className="stat-value">{pendientes}</div>
                  <div className="stat-subtext">{(100 - porcentajeCompletadas).toFixed(1)}%</div>
                </div>
              </div>
            </Col>
          </Row>

          {/* Progress bar */}
          <div className="progress-section">
            <h3 className="progress-title">Progreso General</h3>
            <div className="progress-bar-container">
              <Progress
                percent={Number(porcentajeCompletadas)}
                size="large"
                strokeColor={{
                  "0%": "#d4af37",
                  "100%": "#f0e68c",
                }}
                format={(percent) => <span style={{ color: "#d4af37", fontWeight: "bold" }}>{percent}%</span>}
              />
            </div>
          </div>

          {/* Gráficos */}
          <Row gutter={[24, 24]} className="charts-row">
            <Col xs={24} lg={12}>
              <Card className="chart-card">
                <h3 className="chart-title">Distribución de Tareas</h3>
                <Pie {...configPie} />
              </Card>
            </Col>

            <Col xs={24} lg={12}>
              <Card className="chart-card">
                <h3 className="chart-title">Tareas por Prioridad</h3>
                <Column {...configColumn} />
              </Card>
            </Col>
          </Row>
        </>
      )}
    </div>
  );
}

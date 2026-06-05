import { Menu } from "antd";
import { HomeOutlined, AppstoreOutlined, BarChartOutlined, CheckSquareOutlined } from "@ant-design/icons";
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo y nombre */}
        <div className="navbar-brand">
          <CheckSquareOutlined className="navbar-icon" />
          <span className="navbar-title">Tareas</span>
        </div>

        {/* Menú de navegación */}
        <Menu
          mode="horizontal"
          className="navbar-menu"
          defaultSelectedKeys={["home"]}
        >
          <Menu.Item key="home" icon={<HomeOutlined />}>
            <Link to="/">Inicio</Link>
          </Menu.Item>
          <Menu.Item key="actividades" icon={<AppstoreOutlined />}>
            <Link to="/actividades">Actividades</Link>
          </Menu.Item>
          <Menu.Item key="estadisticas" icon={<BarChartOutlined />}>
            <Link to="/estadisticas">Estadísticas</Link>
          </Menu.Item>
        </Menu>
      </div>
    </nav>
  );
}

export default Navbar;

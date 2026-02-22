import { Link, useLocation } from "react-router-dom";
import {
  DashboardOutlined,
  AppstoreOutlined,
  TagsOutlined,
  SwapOutlined,
  BarChartOutlined,
  LogoutOutlined
} from "@ant-design/icons";

const Sidebar = () => {

  const location = useLocation();

  const menuStyle = (path:string)=>({
    padding:"12px 16px",
    marginBottom:"5px",
    borderRadius:"6px",
    textDecoration:"none",
    display:"flex",
    alignItems:"center",
    gap:"10px",
    color: location.pathname === path ? "#1890ff" : "#666",
    background: location.pathname === path ? "#e6f7ff" : "transparent",
    fontWeight:500
  });

  const logout = ()=>{
    alert("Sesión cerrada"); // luego aquí irá el login real
  }

  return (

    <div
      style={{
        width:"240px",
        height:"100vh",
        background:"#fff",
        borderRight:"1px solid #f0f0f0",
        padding:"20px",
        display:"flex",
        flexDirection:"column",
        justifyContent:"space-between"
      }}
    >

      {/* Parte superior */}
      <div>

        <h2 style={{marginBottom:"30px"}}>StockFlow</h2>

        <Link to="/" style={menuStyle("/")}>
          <DashboardOutlined />
          Dashboard
        </Link>

        <Link to="/inventory" style={menuStyle("/inventory")}>
          <AppstoreOutlined />
          Productos
        </Link>

        <Link to="/categories" style={menuStyle("/categories")}>
          <TagsOutlined />
          Categorias
        </Link>

        <Link to="/movements" style={menuStyle("/movements")}>
          <SwapOutlined />
          Movimientos
        </Link>

        <Link to="/reports" style={menuStyle("/reports")}>
          <BarChartOutlined />
          Reportes
        </Link>

      </div>


      {/* Parte inferior */}
      <div>

        <div
          style={{
            borderTop:"1px solid #f0f0f0",
            paddingTop:"15px"
          }}
        >

          <button
            onClick={logout}
            style={{
              width:"100%",
              padding:"10px",
              borderRadius:"6px",
              border:"1px solid #f0f0f0",
              background:"#fff",
              cursor:"pointer",
              display:"flex",
              alignItems:"center",
              gap:"8px"
            }}
          >
            <LogoutOutlined />
            Cerrar Sesión
          </button>

        </div>

      </div>

    </div>

  );

};

export default Sidebar;
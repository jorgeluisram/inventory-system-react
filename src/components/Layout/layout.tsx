import Sidebar from "./Sidebar";

interface Props {
  children: React.ReactNode;
}

const Layout = ({ children }: Props) => {

  return (

    <div style={{display:"flex", background:"#f0f2f5"}}>

      <Sidebar/>

      <div style={{
        flex:1,
        padding:"20px",
        minHeight:"100vh"
      }}>
        {children}
      </div>

    </div>

  );

};

export default Layout;
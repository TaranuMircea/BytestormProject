import logo from "../assets/logo.png";

const Header = () => (
  <header
    style={{
      display: "flex",
      alignItems: "center",
      backgroundColor: "#ccc",
      padding: "1rem",
      boxShadow: "0px 2px 5px rgba(0,0,0,0.1)",
    }}
  >
    <img
      src={logo}
      alt="ByteStorm Logo"
      style={{ height: "70px", width: "70px", marginRight: "1rem" }}
    />
    <h1 style={{ margin: 0, fontSize: "1.5rem", fontWeight: "bold" }}>
      Precision agriculture
    </h1>
  </header>
);

export default Header;

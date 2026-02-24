import Header from "../components/Header";
import Nav from "../components/Nav";
import Main from "../components/Main";

const Dashboard = () => {
  return (
    <div className="app-container">
      <Header />
      <div className="content">
        <Nav />
        <Main />
      </div>
    </div>
  );
};

export default Dashboard;

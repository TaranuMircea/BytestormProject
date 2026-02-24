import Senzor from "./Senzor";
import Actuator from "./Actuator";

const Main = () => (
  <main className="main">
    <div className="grid-row first">
      <Senzor color="#4CAF50" />
      <Senzor color="#2196F3" />
      <Actuator color="#FF9800" />
      <Senzor color="#9C27B0" />
    </div>
    <div className="grid-row second">
      <Actuator color="#F44336" />
      <Senzor color="#3F51B5" />
      <Actuator color="#00BCD4" />
    </div>
  </main>
);

export default Main;

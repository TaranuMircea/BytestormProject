import { Card, CardContent } from "@mui/material";

const Actuator = ({ color }) => (
  <Card
    style={{
      backgroundColor: color,
      borderRadius: "5px",
      boxShadow: "3px 3px 8px rgba(0,0,0,0.2)",
    }}
  >
    <CardContent
      style={{ padding: "1.5rem", color: "#fff", fontWeight: "bold" }}
    >
      Actuator
    </CardContent>
  </Card>
);

export default Actuator;

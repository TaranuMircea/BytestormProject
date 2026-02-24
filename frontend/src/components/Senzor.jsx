import { Card, CardContent } from "@mui/material";

const Senzor = ({ color }) => (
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
      Senzor
    </CardContent>
  </Card>
);

export default Senzor;

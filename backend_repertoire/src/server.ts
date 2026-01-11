import app from "./app";
import { AppConfig } from "./configs/app.config";
import driver from "./infra/db/neo4j";

const PORT = AppConfig.PORT;

driver
  .verifyConnectivity()
  .then(() => {
    console.log("Connected to Neo4j");
  })
  .catch((error) => {
    console.error("Failed to connect to Neo4j \n ", error);
  });

// Écouter sur 0.0.0.0 pour accepter les connexions externes
app.listen(Number(PORT), "0.0.0.0", () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Accessible at:`);
  console.log(`  - Local:    http://localhost:${PORT}`);
  console.log(`  - Network:  http://20.30.0.195:3000`);
  console.log(`  - Android:  http://10.0.2.2:${PORT}`);
});
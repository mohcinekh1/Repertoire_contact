import neo4j, { Driver } from "neo4j-driver";
import { AppConfig } from "../../configs/app.config";

const driver: Driver = neo4j.driver(
  AppConfig.NEO4J_URI as string,
  neo4j.auth.basic(
    AppConfig.NEO4J_USER as string,
    AppConfig.NEO4J_PASSWORD as string
  )
);
export default driver;

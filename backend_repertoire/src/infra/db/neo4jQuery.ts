import driver from "./neo4j";

export async function runquery(cypher: string, params: any = {}) {
  const session = driver.session();
  try {
    return await session.run(cypher, params);
  } finally {
    await session.close();
  }
}

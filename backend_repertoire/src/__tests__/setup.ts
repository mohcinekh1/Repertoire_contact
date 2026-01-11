import driver from "../infra/db/neo4j";

// Helper to clean database before each test
export async function cleanDatabase() {
  const session = driver.session();
  try {
    await session.run("MATCH (n) DETACH DELETE n");
  } finally {
    await session.close();
  }
}

// Close driver after all tests
export async function closeDatabase() {
  await driver.close();
}

// Sample test data
export const testContacts = {
  alice: {
    name: "Alice",
    email: "alice@test.com",
    phone: "1234567890",
  },
  bob: {
    name: "Bob",
    email: "bob@test.com",
    phone: "0987654321",
  },
  charlie: {
    name: "Charlie",
    email: "charlie@test.com",
    phone: "5555555555",
  },
  diana: {
    name: "Diana",
    email: "diana@test.com",
    phone: "4444444444",
  },
};

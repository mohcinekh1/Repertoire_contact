import driver from "../infra/db/neo4j";
import { randomUUID } from "crypto";
import { faker } from "@faker-js/faker";

interface SeedContact {
  id: string;
  name: string;
  email: string;
  phone: string;
}

interface SeedRelationship {
  from: string;
  to: string;
  type: string;
}

async function seedDatabase() {
  const session = driver.session();

  try {
    console.log("🧹 Cleaning database...");
    await session.run("MATCH (n) DETACH DELETE n");

    console.log("👥 Creating contacts...");

    // Create sample contacts using faker
    const contacts: SeedContact[] = Array.from({ length: 15 }, () => ({
      id: randomUUID(),
      name: faker.person.fullName(),
      email: faker.internet.email(),
      phone: faker.string.numeric("##########"),
    }));

    // Insert contacts
    for (const contact of contacts) {
      await session.run(
        "CREATE (c:Contact {id: $id, name: $name, email: $email, phone: $phone})",
        {
          id: contact.id,
          name: contact.name,
          email: contact.email,
          phone: contact.phone,
        }
      );
    }

    console.log(`✅ Created ${contacts.length} contacts`);

    // Define relationships - create random connections
    const relationships: SeedRelationship[] = [];
    const relationTypes = ["FRIEND_OF", "WORKS_WITH", "FAMILY_OF", "BLOCKED"];
    const historyTypes = ["WAS_FRIEND_OF", "WAS_WORKS_WITH", "WAS_BLOCKED"];

    // Create random current relationships (30-40% of possible pairs)
    for (let i = 0; i < contacts.length; i++) {
      for (let j = i + 1; j < contacts.length; j++) {
        if (Math.random() < 0.35) {
          const type = faker.helpers.arrayElement(relationTypes);

          // Bidirectional for non-blocked relationships
          if (type !== "BLOCKED") {
            relationships.push({ from: contacts[i].id, to: contacts[j].id, type });
            relationships.push({ from: contacts[j].id, to: contacts[i].id, type });
          } else {
            // BLOCKED is typically unidirectional
            relationships.push({ from: contacts[i].id, to: contacts[j].id, type });
          }
        }
      }
    }

    // Create some history relationships (10-15% of contacts)
    for (let i = 0; i < Math.floor(contacts.length * 0.12); i++) {
      const fromIdx = faker.number.int({ min: 0, max: contacts.length - 1 });
      const toIdx = faker.number.int({ min: 0, max: contacts.length - 1 });

      if (fromIdx !== toIdx) {
        const type = faker.helpers.arrayElement(historyTypes);
        relationships.push({
          from: contacts[fromIdx].id,
          to: contacts[toIdx].id,
          type,
        });
      }
    }

    console.log("🔗 Creating relationships...");

    for (const rel of relationships) {
      await session.run(
        `MATCH (c1:Contact { id: $fromId }), (c2:Contact { id: $toId })
         MERGE (c1)-[r:${rel.type}]->(c2)`,
        { fromId: rel.from, toId: rel.to }
      );
    }

    console.log(`✅ Created ${relationships.length} relationships`);

    console.log("\n📋 Sample Contacts (first 10):");
    contacts.slice(0, 10).forEach((c, i) => {
      console.log(`  ${i + 1}. ${c.name} (${c.email})`);
    });

    console.log(`\n📊 Relationship Summary:`);
    console.log(`  • Total relationships created: ${relationships.length}`);
    
    const currentRels = relationships.filter(r => !r.type.startsWith("WAS_"));
    const historyRels = relationships.filter(r => r.type.startsWith("WAS_"));
    
    console.log(`  • Current relationships: ${currentRels.length}`);
    console.log(`  • History relationships: ${historyRels.length}`);
    
    const relByType: { [key: string]: number } = {};
    relationships.forEach(rel => {
      relByType[rel.type] = (relByType[rel.type] || 0) + 1;
    });
    
    Object.entries(relByType).forEach(([type, count]) => {
      console.log(`    - ${type}: ${count}`);
    });

    console.log("\n✨ Database seeding completed successfully!");
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    throw error;
  } finally {
    await session.close();
    await driver.close();
  }
}

seedDatabase();

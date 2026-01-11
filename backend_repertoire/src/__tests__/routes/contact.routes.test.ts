import request from "supertest";
import app from "../../app";
import { cleanDatabase, closeDatabase, testContacts } from "../setup";

describe("Contact Routes", () => {
  beforeEach(async () => {
    await cleanDatabase();
  });

  afterAll(async () => {
    await closeDatabase();
  });

  describe("POST /contacts", () => {
    it("should create a new contact", async () => {
      const response = await request(app)
        .post("/contacts")
        .send(testContacts.alice)
        .expect(201);

      expect(response.body).toHaveProperty("id");
      expect(response.body.name).toBe(testContacts.alice.name);
      expect(response.body.email).toBe(testContacts.alice.email);
      expect(response.body.phone).toBe(testContacts.alice.phone);
    });

    it("should return 400 if name is missing", async () => {
      const response = await request(app)
        .post("/contacts")
        .send({ email: "test@test.com", phone: "1234567890" })
        .expect(400);

      expect(response.body.status).toBe("error");
      expect(response.body.message).toContain("Name is required");
    });

    it("should return 400 if email is invalid", async () => {
      const response = await request(app)
        .post("/contacts")
        .send({ name: "Test", email: "invalid-email", phone: "1234567890" })
        .expect(400);

      expect(response.body.status).toBe("error");
    });

    it("should return 400 if phone is too short", async () => {
      const response = await request(app)
        .post("/contacts")
        .send({ name: "Test", email: "test@test.com", phone: "123" })
        .expect(400);

      expect(response.body.status).toBe("error");
    });
  });

  describe("GET /contacts", () => {
    it("should return empty array when no contacts", async () => {
      const response = await request(app).get("/contacts").expect(200);

      expect(response.body).toEqual([]);
    });

    it("should return all contacts", async () => {
      // Create contacts
      await request(app).post("/contacts").send(testContacts.alice);
      await request(app).post("/contacts").send(testContacts.bob);

      const response = await request(app).get("/contacts").expect(200);

      expect(response.body).toHaveLength(2);
      expect(response.body[0]).toHaveProperty("id");
      expect(response.body[0]).toHaveProperty("name");
      expect(response.body[0]).toHaveProperty("relations");
    });

    it("should return contacts with resolved relations", async () => {
      // Create contacts
      const alice = await request(app)
        .post("/contacts")
        .send(testContacts.alice);
      const bob = await request(app).post("/contacts").send(testContacts.bob);

      // Create friendship
      await request(app)
        .post("/relationships/add-friend")
        .send({ fromId: alice.body.id, toId: bob.body.id });

      const response = await request(app).get("/contacts").expect(200);

      const aliceContact = response.body.find(
        (c: any) => c.id === alice.body.id
      );
      expect(aliceContact.relations).toHaveLength(1);
      expect(aliceContact.relations[0].type).toBe("FRIEND_OF");
      expect(aliceContact.relations[0].contact.id).toBe(bob.body.id);
    });
  });

  describe("GET /contacts/history", () => {
    it("should return contacts with current and past relations", async () => {
      // Create contacts
      const alice = await request(app)
        .post("/contacts")
        .send(testContacts.alice);
      const bob = await request(app).post("/contacts").send(testContacts.bob);

      // Create and remove friendship
      await request(app)
        .post("/relationships/add-friend")
        .send({ fromId: alice.body.id, toId: bob.body.id });

      await request(app)
        .post("/relationships/remove-friend")
        .send({ fromId: alice.body.id, toId: bob.body.id });

      const response = await request(app).get("/contacts/history").expect(200);

      expect(response.body).toHaveLength(2);
      const aliceHistory = response.body.find(
        (c: any) => c.id === alice.body.id
      );
      expect(aliceHistory).toHaveProperty("currentRelations");
      expect(aliceHistory).toHaveProperty("pastRelations");
      expect(aliceHistory.currentRelations).toHaveLength(0);
      expect(aliceHistory.pastRelations).toHaveLength(1);
      expect(aliceHistory.pastRelations[0].type).toBe("WAS_FRIEND_OF");
    });

    it("should separate current and past relations correctly", async () => {
      const alice = await request(app)
        .post("/contacts")
        .send(testContacts.alice);
      const bob = await request(app).post("/contacts").send(testContacts.bob);
      const charlie = await request(app)
        .post("/contacts")
        .send(testContacts.charlie);

      // Current friend
      await request(app)
        .post("/relationships/add-friend")
        .send({ fromId: alice.body.id, toId: bob.body.id });

      // Past work relation
      await request(app)
        .post("/relationships/add-work")
        .send({ fromId: alice.body.id, toId: charlie.body.id });
      await request(app)
        .post("/relationships/remove-work")
        .send({ fromId: alice.body.id, toId: charlie.body.id });

      const response = await request(app).get("/contacts/history").expect(200);

      const aliceHistory = response.body.find(
        (c: any) => c.id === alice.body.id
      );
      expect(aliceHistory.currentRelations).toHaveLength(1);
      expect(aliceHistory.pastRelations).toHaveLength(1);
      expect(aliceHistory.currentRelations[0].type).toBe("FRIEND_OF");
      expect(aliceHistory.pastRelations[0].type).toBe("WAS_WORKS_WITH");
    });
  });
});

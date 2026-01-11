import request from "supertest";
import app from "../../app";
import { cleanDatabase, closeDatabase, testContacts } from "../setup";

describe("Relationship Routes", () => {
  let aliceId: string;
  let bobId: string;
  let charlieId: string;
  let dianaId: string;

  beforeEach(async () => {
    await cleanDatabase();

    // Create test contacts
    const alice = await request(app).post("/contacts").send(testContacts.alice);
    const bob = await request(app).post("/contacts").send(testContacts.bob);
    const charlie = await request(app)
      .post("/contacts")
      .send(testContacts.charlie);
    const diana = await request(app).post("/contacts").send(testContacts.diana);

    aliceId = alice.body.id;
    bobId = bob.body.id;
    charlieId = charlie.body.id;
    dianaId = diana.body.id;
  });

  afterEach(async () => {
    await cleanDatabase();
  });

  afterAll(async () => {
    await closeDatabase();
  });

  describe("POST /relationships/add-friend", () => {
    it("should create a bidirectional friendship", async () => {
      const response = await request(app)
        .post("/relationships/add-friend")
        .send({ fromId: aliceId, toId: bobId })
        .expect(201);

      expect(response.body.message).toContain("Friend added successfully");

      // Verify bidirectional
      const contacts = await request(app).get("/contacts");
      const alice = contacts.body.find((c: any) => c.id === aliceId);
      const bob = contacts.body.find((c: any) => c.id === bobId);

      expect(alice.relations[0].contact.id).toBe(bobId);
      expect(bob.relations[0].contact.id).toBe(aliceId);
    });

    it("should return 400 for self-relation", async () => {
      const response = await request(app)
        .post("/relationships/add-friend")
        .send({ fromId: aliceId, toId: aliceId })
        .expect(400);

      expect(response.body.message).toContain("yourself");
    });

    it("should return 400 if already friends", async () => {
      await request(app)
        .post("/relationships/add-friend")
        .send({ fromId: aliceId, toId: bobId });

      const response = await request(app)
        .post("/relationships/add-friend")
        .send({ fromId: aliceId, toId: bobId })
        .expect(400);

      expect(response.body.message).toContain("already friends");
    });

    it("should return 400 if one contact blocked the other", async () => {
      await request(app)
        .post("/relationships/block-contact")
        .send({ fromId: aliceId, toId: bobId });

      const response = await request(app)
        .post("/relationships/add-friend")
        .send({ fromId: aliceId, toId: bobId })
        .expect(400);

      expect(response.body.message).toContain("blocked");
    });
  });

  describe("POST /relationships/add-work", () => {
    it("should create a bidirectional work relationship", async () => {
      const response = await request(app)
        .post("/relationships/add-work")
        .send({ fromId: aliceId, toId: bobId })
        .expect(201);

      expect(response.body.message).toContain("Work relation added");

      const contacts = await request(app).get("/contacts");
      const alice = contacts.body.find((c: any) => c.id === aliceId);
      expect(alice.relations[0].type).toBe("WORKS_WITH");
    });
  });

  describe("POST /relationships/add-family", () => {
    it("should create a bidirectional family relationship", async () => {
      const response = await request(app)
        .post("/relationships/add-family")
        .send({ fromId: aliceId, toId: bobId })
        .expect(201);

      expect(response.body.message).toContain("Family relation added");

      const contacts = await request(app).get("/contacts");
      const alice = contacts.body.find((c: any) => c.id === aliceId);
      expect(alice.relations[0].type).toBe("FAMILY_OF");
    });
  });

  describe("POST /relationships/block-contact", () => {
    it("should create a unidirectional block relationship", async () => {
      const response = await request(app)
        .post("/relationships/block-contact")
        .send({ fromId: aliceId, toId: bobId })
        .expect(201);

      expect(response.body.message).toContain("blocked successfully");

      const contacts = await request(app).get("/contacts");
      const alice = contacts.body.find((c: any) => c.id === aliceId);
      const bob = contacts.body.find((c: any) => c.id === bobId);

      expect(alice.relations[0].type).toBe("BLOCKED");
      expect(bob.relations).toHaveLength(0); // Unidirectional
    });

    it("should return 400 for blocking yourself", async () => {
      const response = await request(app)
        .post("/relationships/block-contact")
        .send({ fromId: aliceId, toId: aliceId })
        .expect(400);

      expect(response.body.message).toContain("yourself");
    });
  });

  describe("POST /relationships/remove-friend", () => {
    it("should convert FRIEND_OF to WAS_FRIEND_OF", async () => {
      // Create friendship
      await request(app)
        .post("/relationships/add-friend")
        .send({ fromId: aliceId, toId: bobId });

      // Remove friendship
      const response = await request(app)
        .post("/relationships/remove-friend")
        .send({ fromId: aliceId, toId: bobId })
        .expect(200);

      expect(response.body.message).toContain("converted to history");

      // Check history endpoint
      const history = await request(app).get("/contacts/history");
      const alice = history.body.find((c: any) => c.id === aliceId);

      expect(alice.currentRelations).toHaveLength(0);
      expect(alice.pastRelations).toHaveLength(1);
      expect(alice.pastRelations[0].type).toBe("WAS_FRIEND_OF");
    });

    it("should return 400 if not currently friends", async () => {
      const response = await request(app)
        .post("/relationships/remove-friend")
        .send({ fromId: aliceId, toId: bobId })
        .expect(400);

      expect(response.body.message).toContain("No active friendship");
    });
  });

  describe("POST /relationships/remove-work", () => {
    it("should convert WORKS_WITH to WAS_WORKS_WITH", async () => {
      await request(app)
        .post("/relationships/add-work")
        .send({ fromId: aliceId, toId: bobId });

      const response = await request(app)
        .post("/relationships/remove-work")
        .send({ fromId: aliceId, toId: bobId })
        .expect(200);

      expect(response.body.message).toContain("converted to history");

      const history = await request(app).get("/contacts/history");
      const alice = history.body.find((c: any) => c.id === aliceId);

      expect(alice.pastRelations[0].type).toBe("WAS_WORKS_WITH");
    });

    it("should return 400 if not currently coworkers", async () => {
      const response = await request(app)
        .post("/relationships/remove-work")
        .send({ fromId: aliceId, toId: bobId })
        .expect(400);

      expect(response.body.message).toContain("No active work relationship");
    });
  });

  describe("POST /relationships/unblock-contact", () => {
    it("should convert BLOCKED to WAS_BLOCKED", async () => {
      await request(app)
        .post("/relationships/block-contact")
        .send({ fromId: aliceId, toId: bobId });

      const response = await request(app)
        .post("/relationships/unblock-contact")
        .send({ fromId: aliceId, toId: bobId })
        .expect(200);

      expect(response.body.message).toContain("converted to history");

      const history = await request(app).get("/contacts/history");
      const alice = history.body.find((c: any) => c.id === aliceId);

      expect(alice.pastRelations[0].type).toBe("WAS_BLOCKED");
    });

    it("should return 400 if contact is not blocked", async () => {
      const response = await request(app)
        .post("/relationships/unblock-contact")
        .send({ fromId: aliceId, toId: bobId })
        .expect(400);

      expect(response.body.message).toContain("not currently blocked");
    });
  });

  describe("GET /relationships/:id", () => {
    it("should return all relations for a contact", async () => {
      await request(app)
        .post("/relationships/add-friend")
        .send({ fromId: aliceId, toId: bobId });
      await request(app)
        .post("/relationships/add-work")
        .send({ fromId: aliceId, toId: charlieId });

      const response = await request(app)
        .get(`/relationships/${aliceId}`)
        .expect(200);

      expect(response.body).toHaveLength(2);
    });
  });

  describe("Relationship Priority", () => {
    it("should prioritize BLOCKED over other relationships", async () => {
      // Create friendship first
      await request(app)
        .post("/relationships/add-friend")
        .send({ fromId: aliceId, toId: bobId });

      // Then block
      await request(app)
        .post("/relationships/block-contact")
        .send({ fromId: aliceId, toId: bobId });

      const contacts = await request(app).get("/contacts");
      const alice = contacts.body.find((c: any) => c.id === aliceId);

      // Should only show BLOCKED (highest priority)
      expect(alice.relations).toHaveLength(1);
      expect(alice.relations[0].type).toBe("BLOCKED");
    });

    it("should prioritize FAMILY_OF over FRIEND_OF", async () => {
      await request(app)
        .post("/relationships/add-friend")
        .send({ fromId: aliceId, toId: bobId });
      await request(app)
        .post("/relationships/add-family")
        .send({ fromId: aliceId, toId: bobId });

      const contacts = await request(app).get("/contacts");
      const alice = contacts.body.find((c: any) => c.id === aliceId);

      expect(alice.relations[0].type).toBe("FAMILY_OF");
    });

    it("should prioritize FRIEND_OF over WORKS_WITH", async () => {
      await request(app)
        .post("/relationships/add-work")
        .send({ fromId: aliceId, toId: bobId });
      await request(app)
        .post("/relationships/add-friend")
        .send({ fromId: aliceId, toId: bobId });

      const contacts = await request(app).get("/contacts");
      const alice = contacts.body.find((c: any) => c.id === aliceId);

      expect(alice.relations[0].type).toBe("FRIEND_OF");
    });
  });

  describe("Complex Scenarios", () => {
    it("should handle multiple relationships and history correctly", async () => {
      // Alice and Bob are friends
      await request(app)
        .post("/relationships/add-friend")
        .send({ fromId: aliceId, toId: bobId });

      // Alice works with Charlie
      await request(app)
        .post("/relationships/add-work")
        .send({ fromId: aliceId, toId: charlieId });

      // Alice blocks Diana
      await request(app)
        .post("/relationships/block-contact")
        .send({ fromId: aliceId, toId: dianaId });

      // Remove work relationship with Charlie
      await request(app)
        .post("/relationships/remove-work")
        .send({ fromId: aliceId, toId: charlieId });

      const history = await request(app).get("/contacts/history");
      const alice = history.body.find((c: any) => c.id === aliceId);

      expect(alice.currentRelations).toHaveLength(2); // Bob (friend), Diana (blocked)
      expect(alice.pastRelations).toHaveLength(1); // Charlie (was coworker)
    });
  });
});

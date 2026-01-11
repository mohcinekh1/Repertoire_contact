import request from "supertest";
import app from "../../app";

describe("Health Check", () => {
  it("should return 200 for root endpoint", async () => {
    const response = await request(app).get("/").expect(200);
    expect(response.text).toBe("Hello World!");
  });

  it("should return 404 for unknown routes", async () => {
    const response = await request(app).get("/unknown-route").expect(404);

    expect(response.body.status).toBe("error");
    expect(response.body.statusCode).toBe(404);
    expect(response.body.message).toContain("Cannot find");
  });
});

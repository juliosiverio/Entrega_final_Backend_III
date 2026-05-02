const request = require("supertest");
const app = require("../src/app");
const adoptionService = require("../src/services/adoption.service");

describe("Functional tests - adoption.router.js", () => {
  beforeEach(() => {
    adoptionService.clear();
    jest.restoreAllMocks();
  });

  describe("GET /api/adoptions", () => {
    it("returns empty array when no adoptions", async () => {
      const response = await request(app).get("/api/adoptions");

      expect(response.statusCode).toBe(200);
      expect(response.body.status).toBe("success");
      expect(response.body.payload).toEqual([]);
    });
  });

  describe("POST /api/adoptions", () => {
    it("creates adoption successfully with valid payload", async () => {
      const payload = {
        userId: "user-1",
        petId: "pet-1",
        status: "approved",
        notes: "Ready for adoption",
      };
      const response = await request(app).post("/api/adoptions").send(payload);

      expect(response.statusCode).toBe(201);
      expect(response.body.status).toBe("success");
      expect(response.body.payload).toMatchObject(payload);
      expect(response.body.payload.id).toBeDefined();
    });

    it("returns 400 if payload is not an object", async () => {
      const response = await request(app)
        .post("/api/adoptions")
        .set("Content-Type", "application/json")
        .send("not-an-object"); // Enviando un string en lugar de objeto
      expect(response.statusCode).toBe(400);
      expect(response.body.error).toMatch(/must be a JSON object/i);
    });

    it("returns 400 if required fields are missing", async () => {
      const response = await request(app)
        .post("/api/adoptions")
        .send({ userId: "user-2" });

      expect(response.statusCode).toBe(400);
      expect(response.body.status).toBe("error");
      expect(response.body.error).toMatch(/required/i);
    });

    it("returns 400 for invalid status value", async () => {
      const response = await request(app).post("/api/adoptions").send({
        userId: "user-3",
        petId: "pet-3",
        status: "unknown",
      });

      expect(response.statusCode).toBe(400);
      expect(response.body.status).toBe("error");
      expect(response.body.error).toMatch(/status must/i);
    });

    it("returns 500 when service throws (fake error path)", async () => {
      jest.spyOn(adoptionService, "create").mockImplementation(() => {
        throw new Error("DB failure");
      });

      const response = await request(app).post("/api/adoptions").send({
        userId: "user-4",
        petId: "pet-4",
      });

      expect(response.statusCode).toBe(500);
      expect(response.body.status).toBe("error");
      expect(response.body.error).toMatch(/could not create/i);
    });
  });

  describe("GET /api/adoptions/:id", () => {
    it("returns one adoption when ID exists", async () => {
      const created = adoptionService.create({
        userId: "user-5",
        petId: "pet-5",
      });

      const response = await request(app).get(`/api/adoptions/${created.id}`);

      expect(response.statusCode).toBe(200);
      expect(response.body.status).toBe("success");
      expect(response.body.payload.id).toBe(created.id);
    });

    it("returns 404 when ID does not exist", async () => {
      const response = await request(app).get("/api/adoptions/9999");

      expect(response.statusCode).toBe(404);
      expect(response.body.status).toBe("error");
      expect(response.body.error).toMatch(/not found/i);
    });
  });

  describe("DELETE /api/adoptions/:id", () => {
    it("deletes adoption and returns success", async () => {
      const created = adoptionService.create({
        userId: "user-6",
        petId: "pet-6",
      });

      const response = await request(app).delete(`/api/adoptions/${created.id}`);

      expect(response.statusCode).toBe(200);
      expect(response.body.status).toBe("success");
      expect(response.body.message).toMatch(/deleted/i);
    });

    it("returns 404 when deleting unknown ID", async () => {
      const response = await request(app).delete("/api/adoptions/404");

      expect(response.statusCode).toBe(404);
      expect(response.body.status).toBe("error");
      expect(response.body.error).toMatch(/not found/i);
    });
  });
});

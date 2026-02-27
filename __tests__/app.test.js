const request = require("supertest");
const app = require("../index");

describe("Resiliency API", () => {
  test("GET /health should return UP", async () => {
    const res = await request(app).get("/health");
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ status: "UP" });
  });

  test("GET /add should add two numbers", async () => {
    const res = await request(app).get("/add?a=2&b=3");
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ result: 5 });
  });

  test("GET /add should return 400 if params are invalid", async () => {
    const res = await request(app).get("/add?a=foo&b=3");
    expect(res.statusCode).toBe(400);
    expect(res.body).toHaveProperty("error");
  });
});

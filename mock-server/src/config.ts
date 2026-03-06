export const config = {
  port: 4000,
  corsOrigin: "http://localhost:3000",
  simulatedLatencyMs: 300,
  randomErrorRate: 0  // 5% chance of random 500 for resilience testing
};
export default{
  preset: "ts-jest",
  testEnvironment: "jsdom",
  transform: {
    "^.+\\.(ts|tsx)$": "ts-jest"
  },
  moduleFileExtensions: ["ts", "tsx", "js", "jsx", "json", "node"],
  testMatch: ["**/__test__/**/*.test.(ts|tsx|js)"],
  setupFilesAfterEnv: ["<rootDir>/src/setupTests.ts"]
};
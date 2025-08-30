module.exports = {
  testEnvironment: "jsdom",
  transform: {
    "^.+\\.(t|j)sx?$": "babel-jest",
  },
  moduleNameMapper: {
    "^components/(.*)$": "<rootDir>/src/components/$1",
    "^types/(.*)$": "<rootDir>/src/types/$1",
    "^utils/(.*)$": "<rootDir>/src/utils/$1",
    "^api/(.*)$": "<rootDir>/src/api/$1",
    "^reducer/(.*)$": "<rootDir>/src/reducer/$1",
    "^features/(.*)$": "<rootDir>/src/features/$1",
    "\\.(css|less|scss|sass)$": "identity-obj-proxy"
  },
  setupFilesAfterEnv: ["<rootDir>/jest.setup.ts"],
};

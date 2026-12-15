const config = {
  extends: ["@commitlint/config-conventional"],
  rules: {
    "scope-enum": [
      2,
      "always",
      [
        "auth",
        "notification",
        "balance",
        "team-calendar",
        "leave-request",
        "approval",
        "company-calendar",
        "policy",
        "employee",
        "report",
        "shared",
        "domain",
        "lib",
        "db",
        "ui",
        "ci",
        "deps",
        "docs",
      ],
    ],
    "subject-case": [0],
  },
};

export default config;

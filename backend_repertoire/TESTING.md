# 🧪 Testing Guide

## Running Tests

The project includes comprehensive test coverage for all API routes.

### Commands

```bash
# Run all tests once
npm test

# Run tests in watch mode (re-runs on file changes)
npm run test:watch

# Run tests with coverage report
npm run test:coverage

# Run tests with detailed output
npm run test:verbose
```

## Test Structure

```
src/__tests__/
├── setup.ts                           # Test utilities and helpers
└── routes/
    ├── health.test.ts                 # Health check tests
    ├── contact.routes.test.ts         # Contact endpoint tests
    └── relationship.routes.test.ts    # Relationship endpoint tests
```

## Test Coverage

### Contact Routes
- ✅ Create contact with validation
- ✅ Get all contacts
- ✅ Get contacts with relations
- ✅ Get contacts history (current + past relations)
- ✅ Validation errors (missing name, invalid email, short phone)

### Relationship Routes
- ✅ Add friend (bidirectional)
- ✅ Add work relation (bidirectional)
- ✅ Add family relation (bidirectional)
- ✅ Block contact (unidirectional)
- ✅ Remove friend → converts to WAS_FRIEND_OF
- ✅ Remove work → converts to WAS_WORKS_WITH
- ✅ Unblock contact → converts to WAS_BLOCKED
- ✅ Get relations by contact ID
- ✅ Self-relation validation
- ✅ Duplicate relation validation
- ✅ Block prevention for new relations
- ✅ Relationship priority resolution

### Priority Tests
- ✅ BLOCKED > FAMILY_OF > FRIEND_OF > WORKS_WITH
- ✅ Historical relations have lowest priority
- ✅ Multiple relationships resolved correctly

### Complex Scenarios
- ✅ Multiple current and past relationships
- ✅ History tracking across different relation types
- ✅ Bidirectional vs unidirectional behaviors

## Test Database

Tests use your Neo4j database but clean it before each test suite to ensure isolation.

**⚠️ Warning:** Make sure you're using a test database, not production!

Set up a test environment in `.env.test`:

```env
PORT=3001
NEO4J_URI=bolt://localhost:7687
NEO4J_USER=neo4j
NEO4J_PASSWORD=test_password
NODE_ENV=test
```

## Writing New Tests

### Example Test Structure

```typescript
import request from "supertest";
import app from "../../app";
import { cleanDatabase, closeDatabase, testContacts } from "../setup";

describe("Feature Name", () => {
  beforeEach(async () => {
    await cleanDatabase(); // Clean before each test
  });

  afterAll(async () => {
    await closeDatabase(); // Close connection after all tests
  });

  it("should do something", async () => {
    const response = await request(app)
      .post("/endpoint")
      .send({ data: "value" })
      .expect(200);

    expect(response.body).toHaveProperty("field");
  });
});
```

## CI/CD Integration

Add to your CI pipeline:

```yaml
# GitHub Actions example
- name: Run Tests
  run: npm test

- name: Upload Coverage
  run: npm run test:coverage
```

## Test Utilities

### `cleanDatabase()`
Clears all nodes and relationships from Neo4j before each test.

### `closeDatabase()`
Closes the Neo4j driver connection after tests complete.

### `testContacts`
Pre-defined test contact data for consistent testing.

## Troubleshooting

### Tests failing to connect to Neo4j
- Ensure Neo4j is running
- Check connection settings in `.env`
- Verify credentials

### Tests hanging
- Check for missing `await` keywords
- Ensure `afterAll` closes connections
- Use `--forceExit` flag if needed (already configured)

### Port already in use
- Tests don't start a server (use supertest)
- Stop dev server before running tests if needed

## Coverage Goals

Current coverage targets:
- Statements: > 80%
- Branches: > 75%
- Functions: > 80%
- Lines: > 80%

View coverage report:
```bash
npm run test:coverage
open coverage/lcov-report/index.html
```

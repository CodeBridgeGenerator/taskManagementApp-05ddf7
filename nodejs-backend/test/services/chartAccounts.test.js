const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("chartAccounts service", async () => {
  let thisService;
  let chartAccountCreated;
  let usersServiceResults;
  let users;

  

  beforeEach(async () => {
    thisService = await app.service("chartAccounts");

    // Create users here
    usersServiceResults = await app.service("users").Model.create(usersRefData);
    users = {
      createdBy: usersServiceResults[0]._id,
      updatedBy: usersServiceResults[0]._id,
    };
  });

  after(async () => {
    if (usersServiceResults) {
      await Promise.all(
        usersServiceResults.map((i) =>
          app.service("users").Model.findByIdAndDelete(i._id)
        )
      );
    }
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (chartAccounts)");
  });

  describe("#create", () => {
    const options = {"code":"new value","name":"new value","accountType":"new value","description":"new value","active":true};

    beforeEach(async () => {
      chartAccountCreated = await thisService.Model.create({...options, ...users});
    });

    it("should create a new chartAccount", () => {
      assert.strictEqual(chartAccountCreated.code, options.code);
assert.strictEqual(chartAccountCreated.name, options.name);
assert.strictEqual(chartAccountCreated.accountType, options.accountType);
assert.strictEqual(chartAccountCreated.description, options.description);
assert.strictEqual(chartAccountCreated.active, options.active);
assert.strictEqual(chartAccountCreated.active, options.active);
    });
  });

  describe("#get", () => {
    it("should retrieve a chartAccount by ID", async () => {
      const retrieved = await thisService.Model.findById(chartAccountCreated._id);
      assert.strictEqual(retrieved._id.toString(), chartAccountCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"code":"updated value","name":"updated value","accountType":"updated value","description":"updated value","active":false};

    it("should update an existing chartAccount ", async () => {
      const chartAccountUpdated = await thisService.Model.findByIdAndUpdate(
        chartAccountCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(chartAccountUpdated.code, options.code);
assert.strictEqual(chartAccountUpdated.name, options.name);
assert.strictEqual(chartAccountUpdated.accountType, options.accountType);
assert.strictEqual(chartAccountUpdated.description, options.description);
assert.strictEqual(chartAccountUpdated.active, options.active);
assert.strictEqual(chartAccountUpdated.active, options.active);
    });
  });

  describe("#delete", async () => {
    it("should delete a chartAccount", async () => {
      await app
        .service("users")
        .Model.findByIdAndDelete(usersServiceResults._id);

      ;

      const chartAccountDeleted = await thisService.Model.findByIdAndDelete(chartAccountCreated._id);
      assert.strictEqual(chartAccountDeleted._id.toString(), chartAccountCreated._id.toString());
    });
  });
});
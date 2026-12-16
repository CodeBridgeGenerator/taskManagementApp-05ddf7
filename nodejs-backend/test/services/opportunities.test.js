const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("opportunities service", async () => {
  let thisService;
  let opportunityCreated;
  let usersServiceResults;
  let users;

  

  beforeEach(async () => {
    thisService = await app.service("opportunities");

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
    assert.ok(thisService, "Registered the service (opportunities)");
  });

  describe("#create", () => {
    const options = {"name":"new value","account":"parentObjectId","amount":23,"stage":"new value","forecastCategory":"new value","probability":23,"closeDate":"2026-12-16T18:38:53.488Z","opportunityType":"new value","leadSource":"new value","nextStep":"new value","competitor":"new value","ownerName":"new value","description":"new value"};

    beforeEach(async () => {
      opportunityCreated = await thisService.Model.create({...options, ...users});
    });

    it("should create a new opportunity", () => {
      assert.strictEqual(opportunityCreated.name, options.name);
assert.strictEqual(opportunityCreated.account.toString(), options.account.toString());
assert.strictEqual(opportunityCreated.amount, options.amount);
assert.strictEqual(opportunityCreated.stage, options.stage);
assert.strictEqual(opportunityCreated.forecastCategory, options.forecastCategory);
assert.strictEqual(opportunityCreated.probability, options.probability);
assert.strictEqual(opportunityCreated.closeDate.toISOString(), options.closeDate);
assert.strictEqual(opportunityCreated.opportunityType, options.opportunityType);
assert.strictEqual(opportunityCreated.leadSource, options.leadSource);
assert.strictEqual(opportunityCreated.nextStep, options.nextStep);
assert.strictEqual(opportunityCreated.competitor, options.competitor);
assert.strictEqual(opportunityCreated.ownerName, options.ownerName);
assert.strictEqual(opportunityCreated.description, options.description);
    });
  });

  describe("#get", () => {
    it("should retrieve a opportunity by ID", async () => {
      const retrieved = await thisService.Model.findById(opportunityCreated._id);
      assert.strictEqual(retrieved._id.toString(), opportunityCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"name":"updated value","account":`${crmAccountsCreated._id}`,"amount":100,"stage":"updated value","forecastCategory":"updated value","probability":100,"closeDate":"2026-12-16T18:38:53.488Z","opportunityType":"updated value","leadSource":"updated value","nextStep":"updated value","competitor":"updated value","ownerName":"updated value","description":"updated value"};

    it("should update an existing opportunity ", async () => {
      const opportunityUpdated = await thisService.Model.findByIdAndUpdate(
        opportunityCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(opportunityUpdated.name, options.name);
assert.strictEqual(opportunityUpdated.account.toString(), options.account.toString());
assert.strictEqual(opportunityUpdated.amount, options.amount);
assert.strictEqual(opportunityUpdated.stage, options.stage);
assert.strictEqual(opportunityUpdated.forecastCategory, options.forecastCategory);
assert.strictEqual(opportunityUpdated.probability, options.probability);
assert.strictEqual(opportunityUpdated.closeDate.toISOString(), options.closeDate);
assert.strictEqual(opportunityUpdated.opportunityType, options.opportunityType);
assert.strictEqual(opportunityUpdated.leadSource, options.leadSource);
assert.strictEqual(opportunityUpdated.nextStep, options.nextStep);
assert.strictEqual(opportunityUpdated.competitor, options.competitor);
assert.strictEqual(opportunityUpdated.ownerName, options.ownerName);
assert.strictEqual(opportunityUpdated.description, options.description);
    });
  });

  describe("#delete", async () => {
    it("should delete a opportunity", async () => {
      await app
        .service("users")
        .Model.findByIdAndDelete(usersServiceResults._id);

      ;

      const opportunityDeleted = await thisService.Model.findByIdAndDelete(opportunityCreated._id);
      assert.strictEqual(opportunityDeleted._id.toString(), opportunityCreated._id.toString());
    });
  });
});
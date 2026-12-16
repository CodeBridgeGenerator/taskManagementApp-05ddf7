const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("campaigns service", async () => {
  let thisService;
  let campaignCreated;
  let usersServiceResults;
  let users;

  

  beforeEach(async () => {
    thisService = await app.service("campaigns");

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
    assert.ok(thisService, "Registered the service (campaigns)");
  });

  describe("#create", () => {
    const options = {"name":"new value","status":"new value","type":"new value","startDate":"2026-12-16T18:38:53.780Z","endDate":"2026-12-16T18:38:53.780Z","budgetedCost":23,"actualCost":23,"expectedRevenue":23,"numberOfLeads":23,"ownerName":"new value","description":"new value"};

    beforeEach(async () => {
      campaignCreated = await thisService.Model.create({...options, ...users});
    });

    it("should create a new campaign", () => {
      assert.strictEqual(campaignCreated.name, options.name);
assert.strictEqual(campaignCreated.status, options.status);
assert.strictEqual(campaignCreated.type, options.type);
assert.strictEqual(campaignCreated.startDate.toISOString(), options.startDate);
assert.strictEqual(campaignCreated.endDate.toISOString(), options.endDate);
assert.strictEqual(campaignCreated.budgetedCost, options.budgetedCost);
assert.strictEqual(campaignCreated.actualCost, options.actualCost);
assert.strictEqual(campaignCreated.expectedRevenue, options.expectedRevenue);
assert.strictEqual(campaignCreated.numberOfLeads, options.numberOfLeads);
assert.strictEqual(campaignCreated.ownerName, options.ownerName);
assert.strictEqual(campaignCreated.description, options.description);
    });
  });

  describe("#get", () => {
    it("should retrieve a campaign by ID", async () => {
      const retrieved = await thisService.Model.findById(campaignCreated._id);
      assert.strictEqual(retrieved._id.toString(), campaignCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"name":"updated value","status":"updated value","type":"updated value","startDate":"2026-12-16T18:38:53.780Z","endDate":"2026-12-16T18:38:53.780Z","budgetedCost":100,"actualCost":100,"expectedRevenue":100,"numberOfLeads":100,"ownerName":"updated value","description":"updated value"};

    it("should update an existing campaign ", async () => {
      const campaignUpdated = await thisService.Model.findByIdAndUpdate(
        campaignCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(campaignUpdated.name, options.name);
assert.strictEqual(campaignUpdated.status, options.status);
assert.strictEqual(campaignUpdated.type, options.type);
assert.strictEqual(campaignUpdated.startDate.toISOString(), options.startDate);
assert.strictEqual(campaignUpdated.endDate.toISOString(), options.endDate);
assert.strictEqual(campaignUpdated.budgetedCost, options.budgetedCost);
assert.strictEqual(campaignUpdated.actualCost, options.actualCost);
assert.strictEqual(campaignUpdated.expectedRevenue, options.expectedRevenue);
assert.strictEqual(campaignUpdated.numberOfLeads, options.numberOfLeads);
assert.strictEqual(campaignUpdated.ownerName, options.ownerName);
assert.strictEqual(campaignUpdated.description, options.description);
    });
  });

  describe("#delete", async () => {
    it("should delete a campaign", async () => {
      await app
        .service("users")
        .Model.findByIdAndDelete(usersServiceResults._id);

      ;

      const campaignDeleted = await thisService.Model.findByIdAndDelete(campaignCreated._id);
      assert.strictEqual(campaignDeleted._id.toString(), campaignCreated._id.toString());
    });
  });
});
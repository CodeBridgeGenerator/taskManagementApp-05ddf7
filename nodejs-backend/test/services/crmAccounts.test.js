const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("crmAccounts service", async () => {
  let thisService;
  let crmAccountCreated;
  let usersServiceResults;
  let users;

  

  beforeEach(async () => {
    thisService = await app.service("crmAccounts");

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
    assert.ok(thisService, "Registered the service (crmAccounts)");
  });

  describe("#create", () => {
    const options = {"name":"new value","accountNumber":"new value","accountType":"new value","industry":"new value","website":"new value","phone":"new value","annualRevenue":23,"employees":23,"billingStreet":"new value","billingCity":"new value","billingCountry":"new value","ownerName":"new value","sla":"new value","description":"new value"};

    beforeEach(async () => {
      crmAccountCreated = await thisService.Model.create({...options, ...users});
    });

    it("should create a new crmAccount", () => {
      assert.strictEqual(crmAccountCreated.name, options.name);
assert.strictEqual(crmAccountCreated.accountNumber, options.accountNumber);
assert.strictEqual(crmAccountCreated.accountType, options.accountType);
assert.strictEqual(crmAccountCreated.industry, options.industry);
assert.strictEqual(crmAccountCreated.website, options.website);
assert.strictEqual(crmAccountCreated.phone, options.phone);
assert.strictEqual(crmAccountCreated.annualRevenue, options.annualRevenue);
assert.strictEqual(crmAccountCreated.employees, options.employees);
assert.strictEqual(crmAccountCreated.billingStreet, options.billingStreet);
assert.strictEqual(crmAccountCreated.billingCity, options.billingCity);
assert.strictEqual(crmAccountCreated.billingCountry, options.billingCountry);
assert.strictEqual(crmAccountCreated.ownerName, options.ownerName);
assert.strictEqual(crmAccountCreated.sla, options.sla);
assert.strictEqual(crmAccountCreated.description, options.description);
    });
  });

  describe("#get", () => {
    it("should retrieve a crmAccount by ID", async () => {
      const retrieved = await thisService.Model.findById(crmAccountCreated._id);
      assert.strictEqual(retrieved._id.toString(), crmAccountCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"name":"updated value","accountNumber":"updated value","accountType":"updated value","industry":"updated value","website":"updated value","phone":"updated value","annualRevenue":100,"employees":100,"billingStreet":"updated value","billingCity":"updated value","billingCountry":"updated value","ownerName":"updated value","sla":"updated value","description":"updated value"};

    it("should update an existing crmAccount ", async () => {
      const crmAccountUpdated = await thisService.Model.findByIdAndUpdate(
        crmAccountCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(crmAccountUpdated.name, options.name);
assert.strictEqual(crmAccountUpdated.accountNumber, options.accountNumber);
assert.strictEqual(crmAccountUpdated.accountType, options.accountType);
assert.strictEqual(crmAccountUpdated.industry, options.industry);
assert.strictEqual(crmAccountUpdated.website, options.website);
assert.strictEqual(crmAccountUpdated.phone, options.phone);
assert.strictEqual(crmAccountUpdated.annualRevenue, options.annualRevenue);
assert.strictEqual(crmAccountUpdated.employees, options.employees);
assert.strictEqual(crmAccountUpdated.billingStreet, options.billingStreet);
assert.strictEqual(crmAccountUpdated.billingCity, options.billingCity);
assert.strictEqual(crmAccountUpdated.billingCountry, options.billingCountry);
assert.strictEqual(crmAccountUpdated.ownerName, options.ownerName);
assert.strictEqual(crmAccountUpdated.sla, options.sla);
assert.strictEqual(crmAccountUpdated.description, options.description);
    });
  });

  describe("#delete", async () => {
    it("should delete a crmAccount", async () => {
      await app
        .service("users")
        .Model.findByIdAndDelete(usersServiceResults._id);

      ;

      const crmAccountDeleted = await thisService.Model.findByIdAndDelete(crmAccountCreated._id);
      assert.strictEqual(crmAccountDeleted._id.toString(), crmAccountCreated._id.toString());
    });
  });
});
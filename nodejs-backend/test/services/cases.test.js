const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("cases service", async () => {
  let thisService;
  let caseCreated;
  let usersServiceResults;
  let users;

  

  beforeEach(async () => {
    thisService = await app.service("cases");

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
    assert.ok(thisService, "Registered the service (cases)");
  });

  describe("#create", () => {
    const options = {"caseNumber":"new value","subject":"new value","status":"new value","priority":"new value","origin":"new value","type":"new value","account":"parentObjectId","contactName":"new value","ownerName":"new value","description":"new value"};

    beforeEach(async () => {
      caseCreated = await thisService.Model.create({...options, ...users});
    });

    it("should create a new case", () => {
      assert.strictEqual(caseCreated.caseNumber, options.caseNumber);
assert.strictEqual(caseCreated.subject, options.subject);
assert.strictEqual(caseCreated.status, options.status);
assert.strictEqual(caseCreated.priority, options.priority);
assert.strictEqual(caseCreated.origin, options.origin);
assert.strictEqual(caseCreated.type, options.type);
assert.strictEqual(caseCreated.account.toString(), options.account.toString());
assert.strictEqual(caseCreated.contactName, options.contactName);
assert.strictEqual(caseCreated.ownerName, options.ownerName);
assert.strictEqual(caseCreated.description, options.description);
    });
  });

  describe("#get", () => {
    it("should retrieve a case by ID", async () => {
      const retrieved = await thisService.Model.findById(caseCreated._id);
      assert.strictEqual(retrieved._id.toString(), caseCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"caseNumber":"updated value","subject":"updated value","status":"updated value","priority":"updated value","origin":"updated value","type":"updated value","account":`${crmAccountsCreated._id}`,"contactName":"updated value","ownerName":"updated value","description":"updated value"};

    it("should update an existing case ", async () => {
      const caseUpdated = await thisService.Model.findByIdAndUpdate(
        caseCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(caseUpdated.caseNumber, options.caseNumber);
assert.strictEqual(caseUpdated.subject, options.subject);
assert.strictEqual(caseUpdated.status, options.status);
assert.strictEqual(caseUpdated.priority, options.priority);
assert.strictEqual(caseUpdated.origin, options.origin);
assert.strictEqual(caseUpdated.type, options.type);
assert.strictEqual(caseUpdated.account.toString(), options.account.toString());
assert.strictEqual(caseUpdated.contactName, options.contactName);
assert.strictEqual(caseUpdated.ownerName, options.ownerName);
assert.strictEqual(caseUpdated.description, options.description);
    });
  });

  describe("#delete", async () => {
    it("should delete a case", async () => {
      await app
        .service("users")
        .Model.findByIdAndDelete(usersServiceResults._id);

      ;

      const caseDeleted = await thisService.Model.findByIdAndDelete(caseCreated._id);
      assert.strictEqual(caseDeleted._id.toString(), caseCreated._id.toString());
    });
  });
});
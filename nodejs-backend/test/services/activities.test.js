const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("activities service", async () => {
  let thisService;
  let activityCreated;
  let usersServiceResults;
  let users;

  

  beforeEach(async () => {
    thisService = await app.service("activities");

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
    assert.ok(thisService, "Registered the service (activities)");
  });

  describe("#create", () => {
    const options = {"subject":"new value","activityType":"new value","status":"new value","priority":"new value","dueDate":"2026-12-16T18:38:53.568Z","relatedAccount":"parentObjectId","relatedOpportunity":"parentObjectId","relatedContact":"new value","ownerName":"new value","description":"new value"};

    beforeEach(async () => {
      activityCreated = await thisService.Model.create({...options, ...users});
    });

    it("should create a new activity", () => {
      assert.strictEqual(activityCreated.subject, options.subject);
assert.strictEqual(activityCreated.activityType, options.activityType);
assert.strictEqual(activityCreated.status, options.status);
assert.strictEqual(activityCreated.priority, options.priority);
assert.strictEqual(activityCreated.dueDate.toISOString(), options.dueDate);
assert.strictEqual(activityCreated.relatedAccount.toString(), options.relatedAccount.toString());
assert.strictEqual(activityCreated.relatedOpportunity.toString(), options.relatedOpportunity.toString());
assert.strictEqual(activityCreated.relatedContact, options.relatedContact);
assert.strictEqual(activityCreated.ownerName, options.ownerName);
assert.strictEqual(activityCreated.description, options.description);
    });
  });

  describe("#get", () => {
    it("should retrieve a activity by ID", async () => {
      const retrieved = await thisService.Model.findById(activityCreated._id);
      assert.strictEqual(retrieved._id.toString(), activityCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"subject":"updated value","activityType":"updated value","status":"updated value","priority":"updated value","dueDate":"2026-12-16T18:38:53.568Z","relatedAccount":`${crmAccountsCreated._id}`,"relatedOpportunity":`${opportunitiesCreated._id}`,"relatedContact":"updated value","ownerName":"updated value","description":"updated value"};

    it("should update an existing activity ", async () => {
      const activityUpdated = await thisService.Model.findByIdAndUpdate(
        activityCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(activityUpdated.subject, options.subject);
assert.strictEqual(activityUpdated.activityType, options.activityType);
assert.strictEqual(activityUpdated.status, options.status);
assert.strictEqual(activityUpdated.priority, options.priority);
assert.strictEqual(activityUpdated.dueDate.toISOString(), options.dueDate);
assert.strictEqual(activityUpdated.relatedAccount.toString(), options.relatedAccount.toString());
assert.strictEqual(activityUpdated.relatedOpportunity.toString(), options.relatedOpportunity.toString());
assert.strictEqual(activityUpdated.relatedContact, options.relatedContact);
assert.strictEqual(activityUpdated.ownerName, options.ownerName);
assert.strictEqual(activityUpdated.description, options.description);
    });
  });

  describe("#delete", async () => {
    it("should delete a activity", async () => {
      await app
        .service("users")
        .Model.findByIdAndDelete(usersServiceResults._id);

      ;

      const activityDeleted = await thisService.Model.findByIdAndDelete(activityCreated._id);
      assert.strictEqual(activityDeleted._id.toString(), activityCreated._id.toString());
    });
  });
});
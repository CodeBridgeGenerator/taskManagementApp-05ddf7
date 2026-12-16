const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("sprints service", async () => {
  let thisService;
  let sprintCreated;
  let usersServiceResults;
  let users;

  

  beforeEach(async () => {
    thisService = await app.service("sprints");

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
    assert.ok(thisService, "Registered the service (sprints)");
  });

  describe("#create", () => {
    const options = {"name":"new value","goal":"new value","startDate":"2026-12-16T18:38:51.904Z","endDate":"2026-12-16T18:38:51.904Z","status":"new value","owner":"parentObjectId"};

    beforeEach(async () => {
      sprintCreated = await thisService.Model.create({...options, ...users});
    });

    it("should create a new sprint", () => {
      assert.strictEqual(sprintCreated.name, options.name);
assert.strictEqual(sprintCreated.goal, options.goal);
assert.strictEqual(sprintCreated.startDate.toISOString(), options.startDate);
assert.strictEqual(sprintCreated.endDate.toISOString(), options.endDate);
assert.strictEqual(sprintCreated.status, options.status);
assert.strictEqual(sprintCreated.owner.toString(), options.owner.toString());
    });
  });

  describe("#get", () => {
    it("should retrieve a sprint by ID", async () => {
      const retrieved = await thisService.Model.findById(sprintCreated._id);
      assert.strictEqual(retrieved._id.toString(), sprintCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"name":"updated value","goal":"updated value","startDate":"2026-12-16T18:38:51.904Z","endDate":"2026-12-16T18:38:51.904Z","status":"updated value","owner":`${employeesCreated._id}`};

    it("should update an existing sprint ", async () => {
      const sprintUpdated = await thisService.Model.findByIdAndUpdate(
        sprintCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(sprintUpdated.name, options.name);
assert.strictEqual(sprintUpdated.goal, options.goal);
assert.strictEqual(sprintUpdated.startDate.toISOString(), options.startDate);
assert.strictEqual(sprintUpdated.endDate.toISOString(), options.endDate);
assert.strictEqual(sprintUpdated.status, options.status);
assert.strictEqual(sprintUpdated.owner.toString(), options.owner.toString());
    });
  });

  describe("#delete", async () => {
    it("should delete a sprint", async () => {
      await app
        .service("users")
        .Model.findByIdAndDelete(usersServiceResults._id);

      ;

      const sprintDeleted = await thisService.Model.findByIdAndDelete(sprintCreated._id);
      assert.strictEqual(sprintDeleted._id.toString(), sprintCreated._id.toString());
    });
  });
});
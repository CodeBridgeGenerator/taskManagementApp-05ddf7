const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("leaveTypes service", async () => {
  let thisService;
  let leaveTypeCreated;
  let usersServiceResults;
  let users;

  

  beforeEach(async () => {
    thisService = await app.service("leaveTypes");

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
    assert.ok(thisService, "Registered the service (leaveTypes)");
  });

  describe("#create", () => {
    const options = {"name":"new value","code":"new value","daysPerYear":23,"paid":true,"active":true};

    beforeEach(async () => {
      leaveTypeCreated = await thisService.Model.create({...options, ...users});
    });

    it("should create a new leaveType", () => {
      assert.strictEqual(leaveTypeCreated.name, options.name);
assert.strictEqual(leaveTypeCreated.code, options.code);
assert.strictEqual(leaveTypeCreated.daysPerYear, options.daysPerYear);
assert.strictEqual(leaveTypeCreated.paid, options.paid);
assert.strictEqual(leaveTypeCreated.paid, options.paid);
assert.strictEqual(leaveTypeCreated.active, options.active);
assert.strictEqual(leaveTypeCreated.active, options.active);
    });
  });

  describe("#get", () => {
    it("should retrieve a leaveType by ID", async () => {
      const retrieved = await thisService.Model.findById(leaveTypeCreated._id);
      assert.strictEqual(retrieved._id.toString(), leaveTypeCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"name":"updated value","code":"updated value","daysPerYear":100,"paid":false,"active":false};

    it("should update an existing leaveType ", async () => {
      const leaveTypeUpdated = await thisService.Model.findByIdAndUpdate(
        leaveTypeCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(leaveTypeUpdated.name, options.name);
assert.strictEqual(leaveTypeUpdated.code, options.code);
assert.strictEqual(leaveTypeUpdated.daysPerYear, options.daysPerYear);
assert.strictEqual(leaveTypeUpdated.paid, options.paid);
assert.strictEqual(leaveTypeUpdated.paid, options.paid);
assert.strictEqual(leaveTypeUpdated.active, options.active);
assert.strictEqual(leaveTypeUpdated.active, options.active);
    });
  });

  describe("#delete", async () => {
    it("should delete a leaveType", async () => {
      await app
        .service("users")
        .Model.findByIdAndDelete(usersServiceResults._id);

      ;

      const leaveTypeDeleted = await thisService.Model.findByIdAndDelete(leaveTypeCreated._id);
      assert.strictEqual(leaveTypeDeleted._id.toString(), leaveTypeCreated._id.toString());
    });
  });
});
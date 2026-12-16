const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("leaveApplications service", async () => {
  let thisService;
  let leaveApplicationCreated;
  let usersServiceResults;
  let users;

  

  beforeEach(async () => {
    thisService = await app.service("leaveApplications");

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
    assert.ok(thisService, "Registered the service (leaveApplications)");
  });

  describe("#create", () => {
    const options = {"reference":"new value","employee":"parentObjectId","leaveType":"parentObjectId","startDate":"2026-12-16T18:38:51.610Z","endDate":"2026-12-16T18:38:51.610Z","days":23,"reason":"new value","status":"new value","approver":"parentObjectId","decidedOn":"2026-12-16T18:38:51.610Z","decisionNote":"new value"};

    beforeEach(async () => {
      leaveApplicationCreated = await thisService.Model.create({...options, ...users});
    });

    it("should create a new leaveApplication", () => {
      assert.strictEqual(leaveApplicationCreated.reference, options.reference);
assert.strictEqual(leaveApplicationCreated.employee.toString(), options.employee.toString());
assert.strictEqual(leaveApplicationCreated.leaveType.toString(), options.leaveType.toString());
assert.strictEqual(leaveApplicationCreated.startDate.toISOString(), options.startDate);
assert.strictEqual(leaveApplicationCreated.endDate.toISOString(), options.endDate);
assert.strictEqual(leaveApplicationCreated.days, options.days);
assert.strictEqual(leaveApplicationCreated.reason, options.reason);
assert.strictEqual(leaveApplicationCreated.status, options.status);
assert.strictEqual(leaveApplicationCreated.approver.toString(), options.approver.toString());
assert.strictEqual(leaveApplicationCreated.decidedOn.toISOString(), options.decidedOn);
assert.strictEqual(leaveApplicationCreated.decisionNote, options.decisionNote);
    });
  });

  describe("#get", () => {
    it("should retrieve a leaveApplication by ID", async () => {
      const retrieved = await thisService.Model.findById(leaveApplicationCreated._id);
      assert.strictEqual(retrieved._id.toString(), leaveApplicationCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"reference":"updated value","employee":`${employeesCreated._id}`,"leaveType":`${leaveTypesCreated._id}`,"startDate":"2026-12-16T18:38:51.610Z","endDate":"2026-12-16T18:38:51.610Z","days":100,"reason":"updated value","status":"updated value","approver":`${employeesCreated._id}`,"decidedOn":"2026-12-16T18:38:51.610Z","decisionNote":"updated value"};

    it("should update an existing leaveApplication ", async () => {
      const leaveApplicationUpdated = await thisService.Model.findByIdAndUpdate(
        leaveApplicationCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(leaveApplicationUpdated.reference, options.reference);
assert.strictEqual(leaveApplicationUpdated.employee.toString(), options.employee.toString());
assert.strictEqual(leaveApplicationUpdated.leaveType.toString(), options.leaveType.toString());
assert.strictEqual(leaveApplicationUpdated.startDate.toISOString(), options.startDate);
assert.strictEqual(leaveApplicationUpdated.endDate.toISOString(), options.endDate);
assert.strictEqual(leaveApplicationUpdated.days, options.days);
assert.strictEqual(leaveApplicationUpdated.reason, options.reason);
assert.strictEqual(leaveApplicationUpdated.status, options.status);
assert.strictEqual(leaveApplicationUpdated.approver.toString(), options.approver.toString());
assert.strictEqual(leaveApplicationUpdated.decidedOn.toISOString(), options.decidedOn);
assert.strictEqual(leaveApplicationUpdated.decisionNote, options.decisionNote);
    });
  });

  describe("#delete", async () => {
    it("should delete a leaveApplication", async () => {
      await app
        .service("users")
        .Model.findByIdAndDelete(usersServiceResults._id);

      ;

      const leaveApplicationDeleted = await thisService.Model.findByIdAndDelete(leaveApplicationCreated._id);
      assert.strictEqual(leaveApplicationDeleted._id.toString(), leaveApplicationCreated._id.toString());
    });
  });
});
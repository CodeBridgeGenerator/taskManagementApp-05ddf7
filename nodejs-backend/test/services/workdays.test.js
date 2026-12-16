const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("workdays service", async () => {
  let thisService;
  let workdayCreated;
  let usersServiceResults;
  let users;

  

  beforeEach(async () => {
    thisService = await app.service("workdays");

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
    assert.ok(thisService, "Registered the service (workdays)");
  });

  describe("#create", () => {
    const options = {"employee":"parentObjectId","workDate":"2026-12-16T18:38:51.772Z","status":"new value","startTime":"new value","endTime":"new value","hours":23,"leaveApplication":"parentObjectId","notes":"new value"};

    beforeEach(async () => {
      workdayCreated = await thisService.Model.create({...options, ...users});
    });

    it("should create a new workday", () => {
      assert.strictEqual(workdayCreated.employee.toString(), options.employee.toString());
assert.strictEqual(workdayCreated.workDate.toISOString(), options.workDate);
assert.strictEqual(workdayCreated.status, options.status);
assert.strictEqual(workdayCreated.startTime, options.startTime);
assert.strictEqual(workdayCreated.endTime, options.endTime);
assert.strictEqual(workdayCreated.hours, options.hours);
assert.strictEqual(workdayCreated.leaveApplication.toString(), options.leaveApplication.toString());
assert.strictEqual(workdayCreated.notes, options.notes);
    });
  });

  describe("#get", () => {
    it("should retrieve a workday by ID", async () => {
      const retrieved = await thisService.Model.findById(workdayCreated._id);
      assert.strictEqual(retrieved._id.toString(), workdayCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"employee":`${employeesCreated._id}`,"workDate":"2026-12-16T18:38:51.772Z","status":"updated value","startTime":"updated value","endTime":"updated value","hours":100,"leaveApplication":`${leaveApplicationsCreated._id}`,"notes":"updated value"};

    it("should update an existing workday ", async () => {
      const workdayUpdated = await thisService.Model.findByIdAndUpdate(
        workdayCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(workdayUpdated.employee.toString(), options.employee.toString());
assert.strictEqual(workdayUpdated.workDate.toISOString(), options.workDate);
assert.strictEqual(workdayUpdated.status, options.status);
assert.strictEqual(workdayUpdated.startTime, options.startTime);
assert.strictEqual(workdayUpdated.endTime, options.endTime);
assert.strictEqual(workdayUpdated.hours, options.hours);
assert.strictEqual(workdayUpdated.leaveApplication.toString(), options.leaveApplication.toString());
assert.strictEqual(workdayUpdated.notes, options.notes);
    });
  });

  describe("#delete", async () => {
    it("should delete a workday", async () => {
      await app
        .service("users")
        .Model.findByIdAndDelete(usersServiceResults._id);

      ;

      const workdayDeleted = await thisService.Model.findByIdAndDelete(workdayCreated._id);
      assert.strictEqual(workdayDeleted._id.toString(), workdayCreated._id.toString());
    });
  });
});
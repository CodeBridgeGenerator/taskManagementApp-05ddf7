const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("leads service", async () => {
  let thisService;
  let leadCreated;
  let usersServiceResults;
  let users;

  

  beforeEach(async () => {
    thisService = await app.service("leads");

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
    assert.ok(thisService, "Registered the service (leads)");
  });

  describe("#create", () => {
    const options = {"fullName":"new value","company":"new value","email":"new value","phone":"new value","mobile":"new value","title":"new value","status":"new value","source":"new value","rating":"new value","industry":"new value","annualRevenue":23,"numberOfEmployees":23,"street":"new value","city":"new value","country":"new value","ownerName":"new value","notes":"new value"};

    beforeEach(async () => {
      leadCreated = await thisService.Model.create({...options, ...users});
    });

    it("should create a new lead", () => {
      assert.strictEqual(leadCreated.fullName, options.fullName);
assert.strictEqual(leadCreated.company, options.company);
assert.strictEqual(leadCreated.email, options.email);
assert.strictEqual(leadCreated.phone, options.phone);
assert.strictEqual(leadCreated.mobile, options.mobile);
assert.strictEqual(leadCreated.title, options.title);
assert.strictEqual(leadCreated.status, options.status);
assert.strictEqual(leadCreated.source, options.source);
assert.strictEqual(leadCreated.rating, options.rating);
assert.strictEqual(leadCreated.industry, options.industry);
assert.strictEqual(leadCreated.annualRevenue, options.annualRevenue);
assert.strictEqual(leadCreated.numberOfEmployees, options.numberOfEmployees);
assert.strictEqual(leadCreated.street, options.street);
assert.strictEqual(leadCreated.city, options.city);
assert.strictEqual(leadCreated.country, options.country);
assert.strictEqual(leadCreated.ownerName, options.ownerName);
assert.strictEqual(leadCreated.notes, options.notes);
    });
  });

  describe("#get", () => {
    it("should retrieve a lead by ID", async () => {
      const retrieved = await thisService.Model.findById(leadCreated._id);
      assert.strictEqual(retrieved._id.toString(), leadCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"fullName":"updated value","company":"updated value","email":"updated value","phone":"updated value","mobile":"updated value","title":"updated value","status":"updated value","source":"updated value","rating":"updated value","industry":"updated value","annualRevenue":100,"numberOfEmployees":100,"street":"updated value","city":"updated value","country":"updated value","ownerName":"updated value","notes":"updated value"};

    it("should update an existing lead ", async () => {
      const leadUpdated = await thisService.Model.findByIdAndUpdate(
        leadCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(leadUpdated.fullName, options.fullName);
assert.strictEqual(leadUpdated.company, options.company);
assert.strictEqual(leadUpdated.email, options.email);
assert.strictEqual(leadUpdated.phone, options.phone);
assert.strictEqual(leadUpdated.mobile, options.mobile);
assert.strictEqual(leadUpdated.title, options.title);
assert.strictEqual(leadUpdated.status, options.status);
assert.strictEqual(leadUpdated.source, options.source);
assert.strictEqual(leadUpdated.rating, options.rating);
assert.strictEqual(leadUpdated.industry, options.industry);
assert.strictEqual(leadUpdated.annualRevenue, options.annualRevenue);
assert.strictEqual(leadUpdated.numberOfEmployees, options.numberOfEmployees);
assert.strictEqual(leadUpdated.street, options.street);
assert.strictEqual(leadUpdated.city, options.city);
assert.strictEqual(leadUpdated.country, options.country);
assert.strictEqual(leadUpdated.ownerName, options.ownerName);
assert.strictEqual(leadUpdated.notes, options.notes);
    });
  });

  describe("#delete", async () => {
    it("should delete a lead", async () => {
      await app
        .service("users")
        .Model.findByIdAndDelete(usersServiceResults._id);

      ;

      const leadDeleted = await thisService.Model.findByIdAndDelete(leadCreated._id);
      assert.strictEqual(leadDeleted._id.toString(), leadCreated._id.toString());
    });
  });
});
const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("contacts service", async () => {
  let thisService;
  let contactCreated;
  let usersServiceResults;
  let users;

  

  beforeEach(async () => {
    thisService = await app.service("contacts");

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
    assert.ok(thisService, "Registered the service (contacts)");
  });

  describe("#create", () => {
    const options = {"fullName":"new value","email":"new value","phone":"new value","mobile":"new value","title":"new value","department":"new value","account":"parentObjectId","reportsTo":"new value","isPrimary":true,"ownerName":"new value","mailingCity":"new value","notes":"new value"};

    beforeEach(async () => {
      contactCreated = await thisService.Model.create({...options, ...users});
    });

    it("should create a new contact", () => {
      assert.strictEqual(contactCreated.fullName, options.fullName);
assert.strictEqual(contactCreated.email, options.email);
assert.strictEqual(contactCreated.phone, options.phone);
assert.strictEqual(contactCreated.mobile, options.mobile);
assert.strictEqual(contactCreated.title, options.title);
assert.strictEqual(contactCreated.department, options.department);
assert.strictEqual(contactCreated.account.toString(), options.account.toString());
assert.strictEqual(contactCreated.reportsTo, options.reportsTo);
assert.strictEqual(contactCreated.isPrimary, options.isPrimary);
assert.strictEqual(contactCreated.isPrimary, options.isPrimary);
assert.strictEqual(contactCreated.ownerName, options.ownerName);
assert.strictEqual(contactCreated.mailingCity, options.mailingCity);
assert.strictEqual(contactCreated.notes, options.notes);
    });
  });

  describe("#get", () => {
    it("should retrieve a contact by ID", async () => {
      const retrieved = await thisService.Model.findById(contactCreated._id);
      assert.strictEqual(retrieved._id.toString(), contactCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"fullName":"updated value","email":"updated value","phone":"updated value","mobile":"updated value","title":"updated value","department":"updated value","account":`${crmAccountsCreated._id}`,"reportsTo":"updated value","isPrimary":false,"ownerName":"updated value","mailingCity":"updated value","notes":"updated value"};

    it("should update an existing contact ", async () => {
      const contactUpdated = await thisService.Model.findByIdAndUpdate(
        contactCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(contactUpdated.fullName, options.fullName);
assert.strictEqual(contactUpdated.email, options.email);
assert.strictEqual(contactUpdated.phone, options.phone);
assert.strictEqual(contactUpdated.mobile, options.mobile);
assert.strictEqual(contactUpdated.title, options.title);
assert.strictEqual(contactUpdated.department, options.department);
assert.strictEqual(contactUpdated.account.toString(), options.account.toString());
assert.strictEqual(contactUpdated.reportsTo, options.reportsTo);
assert.strictEqual(contactUpdated.isPrimary, options.isPrimary);
assert.strictEqual(contactUpdated.isPrimary, options.isPrimary);
assert.strictEqual(contactUpdated.ownerName, options.ownerName);
assert.strictEqual(contactUpdated.mailingCity, options.mailingCity);
assert.strictEqual(contactUpdated.notes, options.notes);
    });
  });

  describe("#delete", async () => {
    it("should delete a contact", async () => {
      await app
        .service("users")
        .Model.findByIdAndDelete(usersServiceResults._id);

      ;

      const contactDeleted = await thisService.Model.findByIdAndDelete(contactCreated._id);
      assert.strictEqual(contactDeleted._id.toString(), contactCreated._id.toString());
    });
  });
});
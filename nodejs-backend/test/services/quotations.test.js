const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("quotations service", async () => {
  let thisService;
  let quotationCreated;
  let usersServiceResults;
  let users;

  

  beforeEach(async () => {
    thisService = await app.service("quotations");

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
    assert.ok(thisService, "Registered the service (quotations)");
  });

  describe("#create", () => {
    const options = {"reference":"new value","customer":"parentObjectId","quoteDate":"2026-12-16T18:38:52.497Z","validUntil":"2026-12-16T18:38:52.497Z","status":"new value","subtotal":23,"taxAmount":23,"total":23,"notes":"new value"};

    beforeEach(async () => {
      quotationCreated = await thisService.Model.create({...options, ...users});
    });

    it("should create a new quotation", () => {
      assert.strictEqual(quotationCreated.reference, options.reference);
assert.strictEqual(quotationCreated.customer.toString(), options.customer.toString());
assert.strictEqual(quotationCreated.quoteDate.toISOString(), options.quoteDate);
assert.strictEqual(quotationCreated.validUntil.toISOString(), options.validUntil);
assert.strictEqual(quotationCreated.status, options.status);
assert.strictEqual(quotationCreated.subtotal, options.subtotal);
assert.strictEqual(quotationCreated.taxAmount, options.taxAmount);
assert.strictEqual(quotationCreated.total, options.total);
assert.strictEqual(quotationCreated.notes, options.notes);
    });
  });

  describe("#get", () => {
    it("should retrieve a quotation by ID", async () => {
      const retrieved = await thisService.Model.findById(quotationCreated._id);
      assert.strictEqual(retrieved._id.toString(), quotationCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"reference":"updated value","customer":`${customersCreated._id}`,"quoteDate":"2026-12-16T18:38:52.497Z","validUntil":"2026-12-16T18:38:52.497Z","status":"updated value","subtotal":100,"taxAmount":100,"total":100,"notes":"updated value"};

    it("should update an existing quotation ", async () => {
      const quotationUpdated = await thisService.Model.findByIdAndUpdate(
        quotationCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(quotationUpdated.reference, options.reference);
assert.strictEqual(quotationUpdated.customer.toString(), options.customer.toString());
assert.strictEqual(quotationUpdated.quoteDate.toISOString(), options.quoteDate);
assert.strictEqual(quotationUpdated.validUntil.toISOString(), options.validUntil);
assert.strictEqual(quotationUpdated.status, options.status);
assert.strictEqual(quotationUpdated.subtotal, options.subtotal);
assert.strictEqual(quotationUpdated.taxAmount, options.taxAmount);
assert.strictEqual(quotationUpdated.total, options.total);
assert.strictEqual(quotationUpdated.notes, options.notes);
    });
  });

  describe("#delete", async () => {
    it("should delete a quotation", async () => {
      await app
        .service("users")
        .Model.findByIdAndDelete(usersServiceResults._id);

      ;

      const quotationDeleted = await thisService.Model.findByIdAndDelete(quotationCreated._id);
      assert.strictEqual(quotationDeleted._id.toString(), quotationCreated._id.toString());
    });
  });
});
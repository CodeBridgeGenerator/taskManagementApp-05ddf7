const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("invoices service", async () => {
  let thisService;
  let invoiceCreated;
  let usersServiceResults;
  let users;

  

  beforeEach(async () => {
    thisService = await app.service("invoices");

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
    assert.ok(thisService, "Registered the service (invoices)");
  });

  describe("#create", () => {
    const options = {"reference":"new value","customer":"parentObjectId","quotation":"parentObjectId","invoiceDate":"2026-12-16T18:38:52.645Z","dueDate":"2026-12-16T18:38:52.645Z","status":"new value","subtotal":23,"taxAmount":23,"total":23,"amountPaid":23,"balance":23,"notes":"new value"};

    beforeEach(async () => {
      invoiceCreated = await thisService.Model.create({...options, ...users});
    });

    it("should create a new invoice", () => {
      assert.strictEqual(invoiceCreated.reference, options.reference);
assert.strictEqual(invoiceCreated.customer.toString(), options.customer.toString());
assert.strictEqual(invoiceCreated.quotation.toString(), options.quotation.toString());
assert.strictEqual(invoiceCreated.invoiceDate.toISOString(), options.invoiceDate);
assert.strictEqual(invoiceCreated.dueDate.toISOString(), options.dueDate);
assert.strictEqual(invoiceCreated.status, options.status);
assert.strictEqual(invoiceCreated.subtotal, options.subtotal);
assert.strictEqual(invoiceCreated.taxAmount, options.taxAmount);
assert.strictEqual(invoiceCreated.total, options.total);
assert.strictEqual(invoiceCreated.amountPaid, options.amountPaid);
assert.strictEqual(invoiceCreated.balance, options.balance);
assert.strictEqual(invoiceCreated.notes, options.notes);
    });
  });

  describe("#get", () => {
    it("should retrieve a invoice by ID", async () => {
      const retrieved = await thisService.Model.findById(invoiceCreated._id);
      assert.strictEqual(retrieved._id.toString(), invoiceCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"reference":"updated value","customer":`${customersCreated._id}`,"quotation":`${quotationsCreated._id}`,"invoiceDate":"2026-12-16T18:38:52.645Z","dueDate":"2026-12-16T18:38:52.645Z","status":"updated value","subtotal":100,"taxAmount":100,"total":100,"amountPaid":100,"balance":100,"notes":"updated value"};

    it("should update an existing invoice ", async () => {
      const invoiceUpdated = await thisService.Model.findByIdAndUpdate(
        invoiceCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(invoiceUpdated.reference, options.reference);
assert.strictEqual(invoiceUpdated.customer.toString(), options.customer.toString());
assert.strictEqual(invoiceUpdated.quotation.toString(), options.quotation.toString());
assert.strictEqual(invoiceUpdated.invoiceDate.toISOString(), options.invoiceDate);
assert.strictEqual(invoiceUpdated.dueDate.toISOString(), options.dueDate);
assert.strictEqual(invoiceUpdated.status, options.status);
assert.strictEqual(invoiceUpdated.subtotal, options.subtotal);
assert.strictEqual(invoiceUpdated.taxAmount, options.taxAmount);
assert.strictEqual(invoiceUpdated.total, options.total);
assert.strictEqual(invoiceUpdated.amountPaid, options.amountPaid);
assert.strictEqual(invoiceUpdated.balance, options.balance);
assert.strictEqual(invoiceUpdated.notes, options.notes);
    });
  });

  describe("#delete", async () => {
    it("should delete a invoice", async () => {
      await app
        .service("users")
        .Model.findByIdAndDelete(usersServiceResults._id);

      ;

      const invoiceDeleted = await thisService.Model.findByIdAndDelete(invoiceCreated._id);
      assert.strictEqual(invoiceDeleted._id.toString(), invoiceCreated._id.toString());
    });
  });
});
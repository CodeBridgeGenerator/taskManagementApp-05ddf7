const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("products service", async () => {
  let thisService;
  let productCreated;
  let usersServiceResults;
  let users;

  

  beforeEach(async () => {
    thisService = await app.service("products");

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
    assert.ok(thisService, "Registered the service (products)");
  });

  describe("#create", () => {
    const options = {"name":"new value","code":"new value","itemType":"new value","description":"new value","unitPrice":23,"taxRate":23,"unit":"new value","active":true};

    beforeEach(async () => {
      productCreated = await thisService.Model.create({...options, ...users});
    });

    it("should create a new product", () => {
      assert.strictEqual(productCreated.name, options.name);
assert.strictEqual(productCreated.code, options.code);
assert.strictEqual(productCreated.itemType, options.itemType);
assert.strictEqual(productCreated.description, options.description);
assert.strictEqual(productCreated.unitPrice, options.unitPrice);
assert.strictEqual(productCreated.taxRate, options.taxRate);
assert.strictEqual(productCreated.unit, options.unit);
assert.strictEqual(productCreated.active, options.active);
assert.strictEqual(productCreated.active, options.active);
    });
  });

  describe("#get", () => {
    it("should retrieve a product by ID", async () => {
      const retrieved = await thisService.Model.findById(productCreated._id);
      assert.strictEqual(retrieved._id.toString(), productCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"name":"updated value","code":"updated value","itemType":"updated value","description":"updated value","unitPrice":100,"taxRate":100,"unit":"updated value","active":false};

    it("should update an existing product ", async () => {
      const productUpdated = await thisService.Model.findByIdAndUpdate(
        productCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(productUpdated.name, options.name);
assert.strictEqual(productUpdated.code, options.code);
assert.strictEqual(productUpdated.itemType, options.itemType);
assert.strictEqual(productUpdated.description, options.description);
assert.strictEqual(productUpdated.unitPrice, options.unitPrice);
assert.strictEqual(productUpdated.taxRate, options.taxRate);
assert.strictEqual(productUpdated.unit, options.unit);
assert.strictEqual(productUpdated.active, options.active);
assert.strictEqual(productUpdated.active, options.active);
    });
  });

  describe("#delete", async () => {
    it("should delete a product", async () => {
      await app
        .service("users")
        .Model.findByIdAndDelete(usersServiceResults._id);

      ;

      const productDeleted = await thisService.Model.findByIdAndDelete(productCreated._id);
      assert.strictEqual(productDeleted._id.toString(), productCreated._id.toString());
    });
  });
});

    module.exports = function (app) {
        const modelName = "customers";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            name: { type:  String , required: true, unique: true, minLength: 2, maxLength: 120, index: true, trim: true, comment: "Name, inputText, undefined, true, true, true, true, true, true, , , , ," },
email: { type:  String , maxLength: 160, trim: true, comment: "Email, inputText, undefined, true, true, true, true, true, true, , , , ," },
phone: { type:  String , maxLength: 40, trim: true, comment: "Phone, inputText, undefined, true, true, true, true, true, true, , , , ," },
billingAddress: { type:  String , maxLength: 250, trim: true, comment: "Billing address, inputText, undefined, true, true, true, true, true, false, , , , ," },
taxNumber: { type:  String , maxLength: 40, trim: true, comment: "Tax number, inputText, undefined, true, true, true, true, true, true, , , , ," },
paymentTerms: { type:  String , enum: ["Due on receipt","Net 7","Net 15","Net 30","Net 60"], comment: "Payment terms, dropdown, undefined, true, true, true, true, true, true, , , , ," },
active: { type: Boolean, required: undefined, default: true, comment: "Active, p_boolean, undefined, true, true, true, true, true, true, , , , ," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };
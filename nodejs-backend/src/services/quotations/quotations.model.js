
    module.exports = function (app) {
        const modelName = "quotations";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            reference: { type:  String , required: true, unique: true, minLength: 2, maxLength: 40, index: true, trim: true, comment: "Reference, inputText, undefined, true, true, true, true, true, true, , , , ," },
customer: { type: Schema.Types.ObjectId, ref: "customers", comment: "Customer, dropdown, undefined, true, true, true, true, true, true, customers, customers, one-to-one, name," },
quoteDate: { type: Date, required: true, comment: "Quote date, p_calendar, undefined, true, true, true, true, true, true, , , , ," },
validUntil: { type: Date, comment: "Valid until, p_calendar, undefined, true, true, true, true, true, true, , , , ," },
status: { type:  String , required: true, enum: ["Draft","Sent","Accepted","Rejected","Expired"], comment: "Status, dropdown, undefined, true, true, true, true, true, true, , , , ," },
subtotal: { type: Number, max: 100000000, comment: "Subtotal, inputNumber, undefined, true, true, true, true, true, true, , , , ," },
taxAmount: { type: Number, max: 100000000, comment: "Tax amount, inputNumber, undefined, true, true, true, true, true, true, , , , ," },
total: { type: Number, required: true, max: 100000000, comment: "Total, inputNumber, undefined, true, true, true, true, true, true, , , , ," },
notes: { type:  String , maxLength: 1000, trim: true, comment: "Notes, inputTextarea, undefined, true, true, true, true, true, false, , , , ," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };
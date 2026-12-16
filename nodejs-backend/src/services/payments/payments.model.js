
    module.exports = function (app) {
        const modelName = "payments";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            reference: { type:  String , required: true, unique: true, minLength: 2, maxLength: 40, index: true, trim: true, comment: "Reference, inputText, undefined, true, true, true, true, true, true, , , , ," },
invoice: { type: Schema.Types.ObjectId, ref: "invoices", comment: "Invoice, dropdown, undefined, true, true, true, true, true, true, invoices, invoices, one-to-one, reference," },
customer: { type: Schema.Types.ObjectId, ref: "customers", comment: "Customer, dropdown, undefined, true, true, true, true, true, true, customers, customers, one-to-one, name," },
paymentDate: { type: Date, required: true, comment: "Payment date, p_calendar, undefined, true, true, true, true, true, true, , , , ," },
amount: { type: Number, required: true, max: 100000000, comment: "Amount, inputNumber, undefined, true, true, true, true, true, true, , , , ," },
method: { type:  String , required: true, enum: ["Cash","Bank transfer","Card","Cheque","Other"], comment: "Method, dropdown, undefined, true, true, true, true, true, true, , , , ," },
status: { type:  String , required: true, enum: ["Pending","Completed","Failed","Refunded"], comment: "Status, dropdown, undefined, true, true, true, true, true, true, , , , ," },
depositAccount: { type: Schema.Types.ObjectId, ref: "chartAccounts", comment: "Deposit account, dropdown, undefined, true, true, true, true, true, true, chartAccounts, chartAccounts, one-to-one, name," },
notes: { type:  String , maxLength: 500, trim: true, comment: "Notes, inputTextarea, undefined, true, true, true, true, true, false, , , , ," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };

    module.exports = function (app) {
        const modelName = "crmAccounts";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            name: { type:  String , required: true, unique: true, minLength: 2, maxLength: 160, index: true, trim: true, comment: "Account name, inputText, undefined, true, true, true, true, true, true, , , , ," },
accountNumber: { type:  String , maxLength: 40, trim: true, comment: "Account number, inputText, undefined, true, true, true, true, true, true, , , , ," },
accountType: { type:  String , trim: true, enum: ["Customer","Prospect","Partner","Competitor","Other"], comment: "Type, dropdown, undefined, true, true, true, true, true, true, , , , ," },
industry: { type:  String , trim: true, enum: ["Technology","Manufacturing","Finance","Healthcare","Retail","Other"], comment: "Industry, dropdown, undefined, true, true, true, true, true, true, , , , ," },
website: { type:  String , maxLength: 200, trim: true, comment: "Website, inputText, undefined, true, true, true, true, true, true, , , , ," },
phone: { type:  String , maxLength: 40, trim: true, comment: "Phone, inputText, undefined, true, true, true, true, true, true, , , , ," },
annualRevenue: { type: Number, comment: "Annual revenue, inputNumber, undefined, true, true, true, true, true, true, , , , ," },
employees: { type: Number, comment: "Employees, inputNumber, undefined, true, true, true, true, true, true, , , , ," },
billingStreet: { type:  String , maxLength: 160, trim: true, comment: "Billing street, inputText, undefined, true, true, true, true, true, false, , , , ," },
billingCity: { type:  String , maxLength: 80, trim: true, comment: "Billing city, inputText, undefined, true, true, true, true, true, true, , , , ," },
billingCountry: { type:  String , maxLength: 80, trim: true, comment: "Billing country, inputText, undefined, true, true, true, true, true, false, , , , ," },
ownerName: { type:  String , maxLength: 120, trim: true, comment: "Account owner, inputText, undefined, true, true, true, true, true, true, , , , ," },
sla: { type:  String , trim: true, enum: ["Gold","Silver","Bronze","None"], comment: "SLA, dropdown, undefined, true, true, true, true, true, false, , , , ," },
description: { type:  String , maxLength: 2000, trim: true, comment: "Description, inputTextarea, undefined, true, true, true, true, true, false, , , , ," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };
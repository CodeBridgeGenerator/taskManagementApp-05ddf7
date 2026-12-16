
    module.exports = function (app) {
        const modelName = "opportunities";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            name: { type:  String , required: true, minLength: 2, maxLength: 160, trim: true, comment: "Opportunity name, inputText, undefined, true, true, true, true, true, true, , , , ," },
account: { type: Schema.Types.ObjectId, comment: "Account, ObjectId, undefined, true, true, true, true, true, true, crmAccounts, , many-to-one, name," },
amount: { type: Number, required: true, comment: "Amount, inputNumber, undefined, true, true, true, true, true, true, , , , ," },
stage: { type:  String , required: true, trim: true, enum: ["Prospecting","Qualification","Needs Analysis","Proposal","Negotiation","Closed Won","Closed Lost"], comment: "Stage, dropdown, undefined, true, true, true, true, true, true, , , , ," },
forecastCategory: { type:  String , trim: true, enum: ["Pipeline","Best Case","Commit","Closed","Omitted"], comment: "Forecast category, dropdown, undefined, true, true, true, true, true, true, , , , ," },
probability: { type: Number, max: 100, default: 10, comment: "Probability %, inputNumber, undefined, true, true, true, true, true, true, , , , ," },
closeDate: { type: Date, required: true, comment: "Close date, calendar, undefined, true, true, true, true, true, true, , , , ," },
opportunityType: { type:  String , trim: true, enum: ["New Business","Existing Business","Renewal"], comment: "Type, dropdown, undefined, true, true, true, true, true, true, , , , ," },
leadSource: { type:  String , trim: true, enum: ["Web","Phone Inquiry","Partner Referral","Purchased List","Event","Other"], comment: "Lead source, dropdown, undefined, true, true, true, true, true, false, , , , ," },
nextStep: { type:  String , maxLength: 200, trim: true, comment: "Next step, inputText, undefined, true, true, true, true, true, true, , , , ," },
competitor: { type:  String , maxLength: 120, trim: true, comment: "Main competitor, inputText, undefined, true, true, true, true, true, false, , , , ," },
ownerName: { type:  String , maxLength: 120, trim: true, comment: "Opportunity owner, inputText, undefined, true, true, true, true, true, true, , , , ," },
description: { type:  String , maxLength: 2000, trim: true, comment: "Description, inputTextarea, undefined, true, true, true, true, true, false, , , , ," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };

    module.exports = function (app) {
        const modelName = "cases";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            caseNumber: { type:  String , maxLength: 40, trim: true, comment: "Case number, inputText, undefined, true, true, true, true, true, true, , , , ," },
subject: { type:  String , required: true, minLength: 2, maxLength: 200, trim: true, comment: "Subject, inputText, undefined, true, true, true, true, true, true, , , , ," },
status: { type:  String , required: true, trim: true, enum: ["New","Working","Escalated","Closed"], comment: "Status, dropdown, undefined, true, true, true, true, true, true, , , , ," },
priority: { type:  String , required: true, trim: true, enum: ["High","Medium","Low"], comment: "Priority, dropdown, undefined, true, true, true, true, true, true, , , , ," },
origin: { type:  String , trim: true, enum: ["Email","Phone","Web","Chat"], comment: "Case origin, dropdown, undefined, true, true, true, true, true, true, , , , ," },
type: { type:  String , trim: true, enum: ["Problem","Feature Request","Question","Other"], comment: "Type, dropdown, undefined, true, true, true, true, true, true, , , , ," },
account: { type: Schema.Types.ObjectId, comment: "Account, ObjectId, undefined, true, true, true, true, true, true, crmAccounts, , many-to-one, name," },
contactName: { type:  String , maxLength: 120, trim: true, comment: "Contact name, inputText, undefined, true, true, true, true, true, true, , , , ," },
ownerName: { type:  String , maxLength: 120, trim: true, comment: "Case owner, inputText, undefined, true, true, true, true, true, true, , , , ," },
description: { type:  String , maxLength: 2000, trim: true, comment: "Description, inputTextarea, undefined, true, true, true, true, true, false, , , , ," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };
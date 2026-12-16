
    module.exports = function (app) {
        const modelName = "activities";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            subject: { type:  String , required: true, minLength: 2, maxLength: 160, trim: true, comment: "Subject, inputText, undefined, true, true, true, true, true, true, , , , ," },
activityType: { type:  String , required: true, trim: true, enum: ["Call","Meeting","Task","Email"], comment: "Type, dropdown, undefined, true, true, true, true, true, true, , , , ," },
status: { type:  String , required: true, trim: true, enum: ["Open","Completed","Cancelled"], comment: "Status, dropdown, undefined, true, true, true, true, true, true, , , , ," },
priority: { type:  String , trim: true, enum: ["High","Normal","Low"], comment: "Priority, dropdown, undefined, true, true, true, true, true, true, , , , ," },
dueDate: { type: Date, comment: "Due date, calendar, undefined, true, true, true, true, true, true, , , , ," },
relatedAccount: { type: Schema.Types.ObjectId, comment: "Related account, ObjectId, undefined, true, true, true, true, true, true, crmAccounts, , many-to-one, name," },
relatedOpportunity: { type: Schema.Types.ObjectId, comment: "Related opportunity, ObjectId, undefined, true, true, true, true, true, true, opportunities, , many-to-one, name," },
relatedContact: { type:  String , maxLength: 120, trim: true, comment: "Related contact, inputText, undefined, true, true, true, true, true, false, , , , ," },
ownerName: { type:  String , maxLength: 120, trim: true, comment: "Assigned to, inputText, undefined, true, true, true, true, true, true, , , , ," },
description: { type:  String , maxLength: 2000, trim: true, comment: "Comments, inputTextarea, undefined, true, true, true, true, true, false, , , , ," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };
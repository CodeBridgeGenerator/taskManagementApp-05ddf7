
    module.exports = function (app) {
        const modelName = "campaigns";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            name: { type:  String , required: true, minLength: 2, maxLength: 160, trim: true, comment: "Campaign name, inputText, undefined, true, true, true, true, true, true, , , , ," },
status: { type:  String , required: true, trim: true, enum: ["Planned","In Progress","Completed","Aborted"], comment: "Status, dropdown, undefined, true, true, true, true, true, true, , , , ," },
type: { type:  String , trim: true, enum: ["Email","Event","Webinar","Advertisement","Other"], comment: "Type, dropdown, undefined, true, true, true, true, true, true, , , , ," },
startDate: { type: Date, comment: "Start date, calendar, undefined, true, true, true, true, true, true, , , , ," },
endDate: { type: Date, comment: "End date, calendar, undefined, true, true, true, true, true, true, , , , ," },
budgetedCost: { type: Number, comment: "Budgeted cost, inputNumber, undefined, true, true, true, true, true, true, , , , ," },
actualCost: { type: Number, comment: "Actual cost, inputNumber, undefined, true, true, true, true, true, false, , , , ," },
expectedRevenue: { type: Number, comment: "Expected revenue, inputNumber, undefined, true, true, true, true, true, true, , , , ," },
numberOfLeads: { type: Number, comment: "Leads in campaign, inputNumber, undefined, true, true, true, true, true, true, , , , ," },
ownerName: { type:  String , maxLength: 120, trim: true, comment: "Campaign owner, inputText, undefined, true, true, true, true, true, true, , , , ," },
description: { type:  String , maxLength: 2000, trim: true, comment: "Description, inputTextarea, undefined, true, true, true, true, true, false, , , , ," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };
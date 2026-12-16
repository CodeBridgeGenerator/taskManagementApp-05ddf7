
    module.exports = function (app) {
        const modelName = "chartAccounts";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            code: { type:  String , required: true, unique: true, uppercase: true, minLength: 2, maxLength: 20, index: true, trim: true, comment: "Code, inputText, undefined, true, true, true, true, true, true, , , , ," },
name: { type:  String , required: true, unique: true, minLength: 2, maxLength: 120, index: true, trim: true, comment: "Name, inputText, undefined, true, true, true, true, true, true, , , , ," },
accountType: { type:  String , required: true, enum: ["Asset","Liability","Equity","Income","Expense"], comment: "Account type, dropdown, undefined, true, true, true, true, true, true, , , , ," },
description: { type:  String , maxLength: 500, trim: true, comment: "Description, inputTextarea, undefined, true, true, true, true, true, false, , , , ," },
active: { type: Boolean, required: undefined, default: true, comment: "Active, p_boolean, undefined, true, true, true, true, true, true, , , , ," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };
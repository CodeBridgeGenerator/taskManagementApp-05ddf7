
    module.exports = function (app) {
        const modelName = "products";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            name: { type:  String , required: true, unique: true, minLength: 2, maxLength: 120, index: true, trim: true, comment: "Name, inputText, undefined, true, true, true, true, true, true, , , , ," },
code: { type:  String , required: true, unique: true, uppercase: true, minLength: 1, maxLength: 30, index: true, trim: true, comment: "Code, inputText, undefined, true, true, true, true, true, true, , , , ," },
itemType: { type:  String , required: true, enum: ["Product","Service"], comment: "Item type, dropdown, undefined, true, true, true, true, true, true, , , , ," },
description: { type:  String , maxLength: 500, trim: true, comment: "Description, inputTextarea, undefined, true, true, true, true, true, false, , , , ," },
unitPrice: { type: Number, required: true, max: 100000000, comment: "Unit price, inputNumber, undefined, true, true, true, true, true, true, , , , ," },
taxRate: { type: Number, max: 100, comment: "Tax rate %, inputNumber, undefined, true, true, true, true, true, true, , , , ," },
unit: { type:  String , maxLength: 20, trim: true, comment: "Unit, inputText, undefined, true, true, true, true, true, true, , , , ," },
active: { type: Boolean, required: undefined, default: true, comment: "Active, p_boolean, undefined, true, true, true, true, true, true, , , , ," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };
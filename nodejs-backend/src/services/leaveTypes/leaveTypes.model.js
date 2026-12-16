
    module.exports = function (app) {
        const modelName = "leaveTypes";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            name: { type:  String , required: true, unique: true, minLength: 2, maxLength: 80, index: true, trim: true, comment: "Name, inputText, undefined, true, true, true, true, true, true, , , , ," },
code: { type:  String , required: true, unique: true, uppercase: true, minLength: 1, maxLength: 12, index: true, trim: true, comment: "Code, inputText, undefined, true, true, true, true, true, true, , , , ," },
daysPerYear: { type: Number, required: true, max: 365, comment: "Days per year, inputNumber, undefined, true, true, true, true, true, true, , , , ," },
paid: { type: Boolean, required: undefined, default: true, comment: "Paid, p_boolean, undefined, true, true, true, true, true, true, , , , ," },
active: { type: Boolean, required: undefined, default: true, comment: "Active, p_boolean, undefined, true, true, true, true, true, true, , , , ," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };

    module.exports = function (app) {
        const modelName = "sprints";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            name: { type:  String , required: true, unique: true, minLength: 2, maxLength: 80, index: true, trim: true, comment: "Name, inputText, undefined, true, true, true, true, true, true, , , , ," },
goal: { type:  String , maxLength: 500, trim: true, comment: "Goal, inputTextarea, undefined, true, true, true, true, true, false, , , , ," },
startDate: { type: Date, required: true, comment: "Start date, p_calendar, undefined, true, true, true, true, true, true, , , , ," },
endDate: { type: Date, required: true, comment: "End date, p_calendar, undefined, true, true, true, true, true, true, , , , ," },
status: { type:  String , required: true, enum: ["Planned","Active","Completed","Closed"], comment: "Status, dropdown, undefined, true, true, true, true, true, true, , , , ," },
owner: { type: Schema.Types.ObjectId, ref: "employees", comment: "Owner, dropdown, undefined, true, true, true, true, true, true, employees, employees, one-to-one, fullname," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };
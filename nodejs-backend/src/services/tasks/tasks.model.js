
    module.exports = function (app) {
        const modelName = "tasks";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            title: { type:  String , required: true, minLength: 2, maxLength: 160, index: true, trim: true, comment: "Title, inputText, undefined, true, true, true, true, true, true, , , , ," },
description: { type:  String , maxLength: 1000, trim: true, comment: "Description, inputTextarea, undefined, true, true, true, true, true, false, , , , ," },
sprint: { type: Schema.Types.ObjectId, ref: "sprints", comment: "Sprint, dropdown, undefined, true, true, true, true, true, true, sprints, sprints, one-to-one, name," },
assignee: { type: Schema.Types.ObjectId, ref: "employees", comment: "Assignee, dropdown, undefined, true, true, true, true, true, true, employees, employees, one-to-one, fullname," },
status: { type:  String , required: true, enum: ["Backlog","To do","In progress","In review","Done"], comment: "Status, dropdown, undefined, true, true, true, true, true, true, , , , ," },
priority: { type:  String , required: true, enum: ["Low","Medium","High","Urgent"], comment: "Priority, dropdown, undefined, true, true, true, true, true, true, , , , ," },
storyPoints: { type: Number, max: 100, comment: "Story points, inputNumber, undefined, true, true, true, true, true, true, , , , ," },
dueDate: { type: Date, comment: "Due date, p_calendar, undefined, true, true, true, true, true, true, , , , ," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };
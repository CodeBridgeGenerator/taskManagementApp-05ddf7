
    module.exports = function (app) {
        const modelName = "workdays";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            employee: { type: Schema.Types.ObjectId, ref: "employees", comment: "Employee, dropdown, undefined, true, true, true, true, true, true, employees, employees, one-to-one, fullname," },
workDate: { type: Date, required: true, comment: "Work date, p_calendar, undefined, true, true, true, true, true, true, , , , ," },
status: { type:  String , required: true, enum: ["Planned","Present","Absent","Remote","On leave","Holiday"], comment: "Status, dropdown, undefined, true, true, true, true, true, true, , , , ," },
startTime: { type:  String , maxLength: 8, trim: true, comment: "Start time, inputText, undefined, true, true, true, true, true, true, , , , ," },
endTime: { type:  String , maxLength: 8, trim: true, comment: "End time, inputText, undefined, true, true, true, true, true, true, , , , ," },
hours: { type: Number, max: 24, comment: "Hours, inputNumber, undefined, true, true, true, true, true, true, , , , ," },
leaveApplication: { type: Schema.Types.ObjectId, ref: "leaveApplications", comment: "Leave application, dropdown, undefined, true, true, true, true, true, true, leaveApplications, leaveApplications, one-to-one, reference," },
notes: { type:  String , maxLength: 500, trim: true, comment: "Notes, inputTextarea, undefined, true, true, true, true, true, false, , , , ," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };

    module.exports = function (app) {
        const modelName = "leaveApplications";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            reference: { type:  String , required: true, unique: true, minLength: 2, maxLength: 40, index: true, trim: true, comment: "Reference, inputText, undefined, true, true, true, true, true, true, , , , ," },
employee: { type: Schema.Types.ObjectId, ref: "employees", comment: "Employee, dropdown, undefined, true, true, true, true, true, true, employees, employees, one-to-one, fullname," },
leaveType: { type: Schema.Types.ObjectId, ref: "leaveTypes", comment: "Leave type, dropdown, undefined, true, true, true, true, true, true, leaveTypes, leaveTypes, one-to-one, name," },
startDate: { type: Date, required: true, comment: "Start date, p_calendar, undefined, true, true, true, true, true, true, , , , ," },
endDate: { type: Date, required: true, comment: "End date, p_calendar, undefined, true, true, true, true, true, true, , , , ," },
days: { type: Number, required: true, max: 365, comment: "Days, inputNumber, undefined, true, true, true, true, true, true, , , , ," },
reason: { type:  String , maxLength: 500, trim: true, comment: "Reason, inputTextarea, undefined, true, true, true, true, true, false, , , , ," },
status: { type:  String , required: true, enum: ["Draft","Pending","Approved","Rejected","Cancelled"], comment: "Status, dropdown, undefined, true, true, true, true, true, true, , , , ," },
approver: { type: Schema.Types.ObjectId, ref: "employees", comment: "Approver, dropdown, undefined, true, true, true, true, true, true, employees, employees, one-to-one, fullname," },
decidedOn: { type: Date, comment: "Decided on, p_calendar, undefined, true, true, true, true, true, false, , , , ," },
decisionNote: { type:  String , maxLength: 500, trim: true, comment: "Decision note, inputTextarea, undefined, true, true, true, true, true, false, , , , ," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };
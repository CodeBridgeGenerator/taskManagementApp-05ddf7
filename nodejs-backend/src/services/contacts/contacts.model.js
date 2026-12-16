
    module.exports = function (app) {
        const modelName = "contacts";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            fullName: { type:  String , required: true, minLength: 2, maxLength: 120, trim: true, comment: "Full name, inputText, undefined, true, true, true, true, true, true, , , , ," },
email: { type:  String , maxLength: 160, trim: true, comment: "Email, inputText, undefined, true, true, true, true, true, true, , , , ," },
phone: { type:  String , maxLength: 40, trim: true, comment: "Phone, inputText, undefined, true, true, true, true, true, true, , , , ," },
mobile: { type:  String , maxLength: 40, trim: true, comment: "Mobile, inputText, undefined, true, true, true, true, true, false, , , , ," },
title: { type:  String , maxLength: 80, trim: true, comment: "Title, inputText, undefined, true, true, true, true, true, true, , , , ," },
department: { type:  String , maxLength: 80, trim: true, comment: "Department, inputText, undefined, true, true, true, true, true, true, , , , ," },
account: { type: Schema.Types.ObjectId, comment: "Account, ObjectId, undefined, true, true, true, true, true, true, crmAccounts, , many-to-one, name," },
reportsTo: { type:  String , maxLength: 120, trim: true, comment: "Reports to, inputText, undefined, true, true, true, true, true, false, , , , ," },
isPrimary: { type: Boolean, required: false, default: false, comment: "Primary contact, p_boolean, undefined, true, true, true, true, true, true, , , , ," },
ownerName: { type:  String , maxLength: 120, trim: true, comment: "Contact owner, inputText, undefined, true, true, true, true, true, false, , , , ," },
mailingCity: { type:  String , maxLength: 80, trim: true, comment: "Mailing city, inputText, undefined, true, true, true, true, true, false, , , , ," },
notes: { type:  String , maxLength: 2000, trim: true, comment: "Description, inputTextarea, undefined, true, true, true, true, true, false, , , , ," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };

    module.exports = function (app) {
        const modelName = "leads";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            fullName: { type:  String , required: true, minLength: 2, maxLength: 120, trim: true, comment: "Full name, inputText, undefined, true, true, true, true, true, true, , , , ," },
company: { type:  String , maxLength: 120, trim: true, comment: "Company, inputText, undefined, true, true, true, true, true, true, , , , ," },
email: { type:  String , maxLength: 160, trim: true, comment: "Email, inputText, undefined, true, true, true, true, true, true, , , , ," },
phone: { type:  String , maxLength: 40, trim: true, comment: "Phone, inputText, undefined, true, true, true, true, true, true, , , , ," },
mobile: { type:  String , maxLength: 40, trim: true, comment: "Mobile, inputText, undefined, true, true, true, true, true, false, , , , ," },
title: { type:  String , maxLength: 80, trim: true, comment: "Title, inputText, undefined, true, true, true, true, true, true, , , , ," },
status: { type:  String , required: true, trim: true, enum: ["New","Working","Nurturing","Qualified","Unqualified"], comment: "Status, dropdown, undefined, true, true, true, true, true, true, , , , ," },
source: { type:  String , trim: true, enum: ["Web","Phone Inquiry","Partner Referral","Purchased List","Event","Other"], comment: "Lead source, dropdown, undefined, true, true, true, true, true, true, , , , ," },
rating: { type:  String , trim: true, enum: ["Hot","Warm","Cold"], comment: "Rating, dropdown, undefined, true, true, true, true, true, true, , , , ," },
industry: { type:  String , trim: true, enum: ["Technology","Manufacturing","Finance","Healthcare","Retail","Other"], comment: "Industry, dropdown, undefined, true, true, true, true, true, false, , , , ," },
annualRevenue: { type: Number, comment: "Annual revenue, inputNumber, undefined, true, true, true, true, true, false, , , , ," },
numberOfEmployees: { type: Number, comment: "Employees, inputNumber, undefined, true, true, true, true, true, false, , , , ," },
street: { type:  String , maxLength: 160, trim: true, comment: "Street, inputText, undefined, true, true, true, true, true, false, , , , ," },
city: { type:  String , maxLength: 80, trim: true, comment: "City, inputText, undefined, true, true, true, true, true, true, , , , ," },
country: { type:  String , maxLength: 80, trim: true, comment: "Country, inputText, undefined, true, true, true, true, true, false, , , , ," },
ownerName: { type:  String , maxLength: 120, trim: true, comment: "Lead owner, inputText, undefined, true, true, true, true, true, true, , , , ," },
notes: { type:  String , maxLength: 2000, trim: true, comment: "Description, inputTextarea, undefined, true, true, true, true, true, false, , , , ," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };
const tasks = require("./tasks/tasks.service.js");
const collaborators = require("./collaborators/collaborators.service.js");
const progressNotes = require("./progressNotes/progressNotes.service.js");
const leaveApplications = require("./leaveApplications/leaveApplications.service.js");
const workdays = require("./workdays/workdays.service.js");
const sprints = require("./sprints/sprints.service.js");
const leaveTypes = require("./leaveTypes/leaveTypes.service.js");
const customers = require("./customers/customers.service.js");
const products = require("./products/products.service.js");
const quotations = require("./quotations/quotations.service.js");
const invoices = require("./invoices/invoices.service.js");
const payments = require("./payments/payments.service.js");
const chartAccounts = require("./chartAccounts/chartAccounts.service.js");
const leads = require("./leads/leads.service.js");
const crmAccounts = require("./crmAccounts/crmAccounts.service.js");
const contacts = require("./contacts/contacts.service.js");
const opportunities = require("./opportunities/opportunities.service.js");
const activities = require("./activities/activities.service.js");
const cases = require("./cases/cases.service.js");
const campaigns = require("./campaigns/campaigns.service.js");
// ~cb-add-require-service-name~

// eslint-disable-next-line no-unused-vars
module.exports = function (app) {
  app.configure(tasks);
  app.configure(collaborators);
  app.configure(progressNotes);
  app.configure(leaveApplications);
  app.configure(workdays);
  app.configure(sprints);
  app.configure(leaveTypes);
  app.configure(customers);
  app.configure(products);
  app.configure(quotations);
  app.configure(invoices);
  app.configure(payments);
  app.configure(chartAccounts);
  app.configure(leads);
  app.configure(crmAccounts);
  app.configure(contacts);
  app.configure(opportunities);
  app.configure(activities);
  app.configure(cases);
  app.configure(campaigns);
    // ~cb-add-configure-service-name~
};

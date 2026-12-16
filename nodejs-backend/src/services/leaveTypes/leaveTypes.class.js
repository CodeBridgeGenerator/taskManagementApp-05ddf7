const { Service } = require("feathers-mongoose");
const FindService = require("../../utils/abstracts/FindService");
const MixedService = FindService(Service);

exports.LeaveTypes = class LeaveTypes extends MixedService {
  
};
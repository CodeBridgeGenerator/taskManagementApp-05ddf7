
import { faker } from "@faker-js/faker";
export default (user,count,employeeIds,leaveTypeIds,approverIds) => {
    let data = [];
    for (let i = 0; i < count; i++) {
        const fake = {
reference: faker.lorem.sentence(1),
employee: employeeIds[i % employeeIds.length],
leaveType: leaveTypeIds[i % leaveTypeIds.length],
startDate: faker.lorem.sentence(1),
endDate: faker.lorem.sentence(1),
days: faker.lorem.sentence(1),
reason: faker.lorem.sentence(1),
status: faker.lorem.sentence(1),
approver: approverIds[i % approverIds.length],
decidedOn: faker.lorem.sentence(1),
decisionNote: faker.lorem.sentence(1),

updatedBy: user._id,
createdBy: user._id
        };
        data = [...data, fake];
    }
    return data;
};

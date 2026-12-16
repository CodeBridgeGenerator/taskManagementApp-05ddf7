
import { faker } from "@faker-js/faker";
export default (user,count,employeeIds,leaveApplicationIds) => {
    let data = [];
    for (let i = 0; i < count; i++) {
        const fake = {
employee: employeeIds[i % employeeIds.length],
workDate: faker.lorem.sentence(1),
status: faker.lorem.sentence(1),
startTime: faker.lorem.sentence(1),
endTime: faker.lorem.sentence(1),
hours: faker.lorem.sentence(1),
leaveApplication: leaveApplicationIds[i % leaveApplicationIds.length],
notes: faker.lorem.sentence(1),

updatedBy: user._id,
createdBy: user._id
        };
        data = [...data, fake];
    }
    return data;
};

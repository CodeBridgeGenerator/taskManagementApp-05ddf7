
import { faker } from "@faker-js/faker";
export default (user,count) => {
    let data = [];
    for (let i = 0; i < count; i++) {
        const fake = {
caseNumber: faker.lorem.sentence(1),
subject: faker.lorem.sentence(1),
status: faker.lorem.sentence(1),
priority: faker.lorem.sentence(1),
origin: faker.lorem.sentence(1),
type: faker.lorem.sentence(1),
contactName: faker.lorem.sentence(1),
ownerName: faker.lorem.sentence(1),
description: faker.lorem.sentence(1),

updatedBy: user._id,
createdBy: user._id
        };
        data = [...data, fake];
    }
    return data;
};

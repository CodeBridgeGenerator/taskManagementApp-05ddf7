
import { faker } from "@faker-js/faker";
export default (user,count) => {
    let data = [];
    for (let i = 0; i < count; i++) {
        const fake = {
subject: faker.lorem.sentence(1),
activityType: faker.lorem.sentence(1),
status: faker.lorem.sentence(1),
priority: faker.lorem.sentence(1),
dueDate: faker.lorem.sentence(1),
relatedContact: faker.lorem.sentence(1),
ownerName: faker.lorem.sentence(1),
description: faker.lorem.sentence(1),

updatedBy: user._id,
createdBy: user._id
        };
        data = [...data, fake];
    }
    return data;
};

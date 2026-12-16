
import { faker } from "@faker-js/faker";
export default (user,count) => {
    let data = [];
    for (let i = 0; i < count; i++) {
        const fake = {
name: faker.lorem.sentence(1),
amount: faker.lorem.sentence(1),
stage: faker.lorem.sentence(1),
forecastCategory: faker.lorem.sentence(1),
probability: faker.lorem.sentence(1),
closeDate: faker.lorem.sentence(1),
opportunityType: faker.lorem.sentence(1),
leadSource: faker.lorem.sentence(1),
nextStep: faker.lorem.sentence(1),
competitor: faker.lorem.sentence(1),
ownerName: faker.lorem.sentence(1),
description: faker.lorem.sentence(1),

updatedBy: user._id,
createdBy: user._id
        };
        data = [...data, fake];
    }
    return data;
};


import { faker } from "@faker-js/faker";
export default (user,count) => {
    let data = [];
    for (let i = 0; i < count; i++) {
        const fake = {
name: faker.lorem.sentence(1),
accountNumber: faker.lorem.sentence(1),
accountType: faker.lorem.sentence(1),
industry: faker.lorem.sentence(1),
website: faker.lorem.sentence(1),
phone: faker.lorem.sentence(1),
annualRevenue: faker.lorem.sentence(1),
employees: faker.lorem.sentence(1),
billingStreet: faker.lorem.sentence(1),
billingCity: faker.lorem.sentence(1),
billingCountry: faker.lorem.sentence(1),
ownerName: faker.lorem.sentence(1),
sla: faker.lorem.sentence(1),
description: faker.lorem.sentence(1),

updatedBy: user._id,
createdBy: user._id
        };
        data = [...data, fake];
    }
    return data;
};


import { faker } from "@faker-js/faker";
export default (user,count) => {
    let data = [];
    for (let i = 0; i < count; i++) {
        const fake = {
fullName: faker.lorem.sentence(1),
company: faker.lorem.sentence(1),
email: faker.internet.email(),
phone: faker.lorem.sentence(1),
mobile: faker.lorem.sentence(1),
title: faker.lorem.sentence(1),
status: faker.lorem.sentence(1),
source: faker.lorem.sentence(1),
rating: faker.lorem.sentence(1),
industry: faker.lorem.sentence(1),
annualRevenue: faker.lorem.sentence(1),
numberOfEmployees: faker.lorem.sentence(1),
street: faker.lorem.sentence(1),
city: faker.lorem.sentence(1),
country: faker.lorem.sentence(1),
ownerName: faker.lorem.sentence(1),
notes: faker.lorem.sentence(1),

updatedBy: user._id,
createdBy: user._id
        };
        data = [...data, fake];
    }
    return data;
};

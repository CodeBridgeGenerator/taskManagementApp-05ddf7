
import { faker } from "@faker-js/faker";
export default (user,count) => {
    let data = [];
    for (let i = 0; i < count; i++) {
        const fake = {
fullName: faker.lorem.sentence(1),
email: faker.internet.email(),
phone: faker.lorem.sentence(1),
mobile: faker.lorem.sentence(1),
title: faker.lorem.sentence(1),
department: faker.lorem.sentence(1),
reportsTo: faker.lorem.sentence(1),
isPrimary: faker.lorem.sentence(1),
ownerName: faker.lorem.sentence(1),
mailingCity: faker.lorem.sentence(1),
notes: faker.lorem.sentence(1),

updatedBy: user._id,
createdBy: user._id
        };
        data = [...data, fake];
    }
    return data;
};

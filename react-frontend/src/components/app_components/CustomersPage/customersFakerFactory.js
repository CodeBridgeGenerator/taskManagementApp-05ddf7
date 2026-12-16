
import { faker } from "@faker-js/faker";
export default (user,count) => {
    let data = [];
    for (let i = 0; i < count; i++) {
        const fake = {
name: faker.lorem.sentence(1),
email: faker.internet.email(),
phone: faker.lorem.sentence(1),
billingAddress: faker.lorem.sentence(1),
taxNumber: faker.lorem.sentence(1),
paymentTerms: faker.lorem.sentence(1),
active: faker.lorem.sentence(1),

updatedBy: user._id,
createdBy: user._id
        };
        data = [...data, fake];
    }
    return data;
};

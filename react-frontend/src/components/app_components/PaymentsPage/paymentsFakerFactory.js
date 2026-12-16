
import { faker } from "@faker-js/faker";
export default (user,count,invoiceIds,customerIds,depositAccountIds) => {
    let data = [];
    for (let i = 0; i < count; i++) {
        const fake = {
reference: faker.lorem.sentence(1),
invoice: invoiceIds[i % invoiceIds.length],
customer: customerIds[i % customerIds.length],
paymentDate: faker.lorem.sentence(1),
amount: faker.lorem.sentence(1),
method: faker.lorem.sentence(1),
status: faker.lorem.sentence(1),
depositAccount: depositAccountIds[i % depositAccountIds.length],
notes: faker.lorem.sentence(1),

updatedBy: user._id,
createdBy: user._id
        };
        data = [...data, fake];
    }
    return data;
};

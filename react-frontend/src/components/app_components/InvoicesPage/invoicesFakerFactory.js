
import { faker } from "@faker-js/faker";
export default (user,count,customerIds,quotationIds) => {
    let data = [];
    for (let i = 0; i < count; i++) {
        const fake = {
reference: faker.lorem.sentence(1),
customer: customerIds[i % customerIds.length],
quotation: quotationIds[i % quotationIds.length],
invoiceDate: faker.lorem.sentence(1),
dueDate: faker.lorem.sentence(1),
status: faker.lorem.sentence(1),
subtotal: faker.lorem.sentence(1),
taxAmount: faker.lorem.sentence(1),
total: faker.lorem.sentence(1),
amountPaid: faker.lorem.sentence(1),
balance: faker.lorem.sentence(1),
notes: faker.lorem.sentence(1),

updatedBy: user._id,
createdBy: user._id
        };
        data = [...data, fake];
    }
    return data;
};


import { faker } from "@faker-js/faker";
export default (user,count,sprintIds,assigneeIds) => {
    let data = [];
    for (let i = 0; i < count; i++) {
        const fake = {
title: faker.lorem.sentence(1),
description: faker.lorem.sentence(1),
sprint: sprintIds[i % sprintIds.length],
assignee: assigneeIds[i % assigneeIds.length],
status: faker.lorem.sentence(1),
priority: faker.lorem.sentence(1),
storyPoints: faker.lorem.sentence(1),
dueDate: faker.lorem.sentence(1),

updatedBy: user._id,
createdBy: user._id
        };
        data = [...data, fake];
    }
    return data;
};

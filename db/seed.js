import { faker } from "@faker-js/faker";
import db from "#db/client";
import { createEmployee } from "#db/queries/employees";

await db.connect();
await seedEmployees();
await db.end();
console.log("🌱 Database seeded.");

async function seedEmployees() {
  // TODO
  // get a list of employees
  for (let i = 0; 1 < 10; i++) {
    // create employee variable
    const employee = {
      name: faker.book.title(),
      birthday: faker.date.past({ years: 10 }),
      salary: faker.number.int({ min: 55000, max: 120000 }),
    };
    // insert data into empoyee data base
    await createEmployee(employee);
  }
}

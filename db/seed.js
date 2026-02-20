import db from "#db/client";
import { createEmployee } from "./queries/employees.js";
console.log("🌱 Database seeded.");

async function seedEmployees() {
  // TODO
  await db.connect();
  console.log("Creating employees");

  for (let employeeCount = 1; employeeCount <= 10; employeeCount++) {
    await createEmployee({
      name: `test${employeeCount}`,
      birthday: "2001-05-5",
      salary: 100,
    });
  }
  console.log("Created employees");
  console.log("🌱 Database seeded.");
  await db.end();
}

await seedEmployees();

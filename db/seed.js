import db from "#db/client";

await db.connect();
await seedEmployees();
await db.end();
console.log("🌱 Database seeded.");

async function seedEmployees() {
  const employees = [
    { name: "Alice Johnson", birthday: "1990-01-15", salary: 65000 },
    { name: "Bob Smith", birthday: "1985-03-22", salary: 72000 },
    { name: "Carla Diaz", birthday: "1992-07-09", salary: 58000 },
    { name: "David Lee", birthday: "1988-11-30", salary: 81000 },
    { name: "Ella Nguyen", birthday: "1995-05-05", salary: 64000 },
    { name: "Frank Brown", birthday: "1979-09-18", salary: 90000 },
    { name: "Grace Kim", birthday: "1991-12-12", salary: 67000 },
    { name: "Henry Wilson", birthday: "1983-02-27", salary: 76000 },
    { name: "Ivy Chen", birthday: "1996-08-14", salary: 61000 },
    { name: "Jack Turner", birthday: "1987-04-03", salary: 71000 },
  ];

  for (const employee of employees) {
    await db.query(
      `INSERT INTO employees (name, birthday, salary)
       VALUES ($1, $2, $3)`,
      [employee.name, employee.birthday, employee.salary]
    );
  }
}

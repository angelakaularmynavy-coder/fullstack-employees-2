import express from "express";
import {
  getEmployees,
  getEmployee,
  createEmployee,
  updateEmployee,
  deleteEmployee,
} from "#db/queries/employees";

const router = express.Router();

function requireEmployeeFields(req, res, next) {
  const { name, birthday, salary } = req.body ?? {};
  if (!name || !birthday || salary === undefined) {
    return res.status(400).send("Missing required employee fields.");
  }
  next();
}

async function getEmployeeOr404(req, res, next) {
  const employee = await getEmployee(req.params.id);
  if (!employee) {
    return res.status(404).send("Employee not found.");
  }
  req.employee = employee;
  next();
}

router.get("/", async (req, res) => {
  const employees = await getEmployees();
  res.send(employees);
});

router.post("/", requireEmployeeFields, async (req, res) => {
  const newEmployee = await createEmployee(req.body);
  res.status(201).send(newEmployee);
});

router.get("/:id", getEmployeeOr404, (req, res) => {
  res.send(req.employee);
});

router.delete("/:id", getEmployeeOr404, async (req, res) => {
  await deleteEmployee(req.params.id);
  res.status(204).send();
});

router.put("/:id", getEmployeeOr404, requireEmployeeFields, async (req, res) => {
  const updated = await updateEmployee({ id: req.params.id, ...req.body });
  res.send(updated);
});

export default router;

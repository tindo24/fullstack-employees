import express from "express";
const router = express.Router();
export default router;

import {
  createEmployee,
  getEmployees,
  updateEmployee,
  getEmployee,
  deleteEmployee,
} from "#db/queries/employees";

// TODO: this file!
router
  .route("/")
  .get(async (req, res) => {
    const employees = await getEmployees();
    res.send(employees);
  })
  .post(async (req, res) => {
    if (!req.body) return res.status(400).send(" Request must have a body");
    const { name, birthday, salary } = req.body;
    if (!name || !birthday || !salary)
      return res.status(400).send(" Request must have: name, birthday, salary");
    const employee = await createEmployee({ name, birthday, salary });
    res.status(201).send(employee);
  });

// GET EMPLOYEE ID, make sure its an integer and it also exisits
router.param("id", async (req, res, next, id) => {
  if (!/^\d+$/.test(id))
    return res.status(400).send("ID must be a positive integer");
  console.log("ID", id);
  const employee = await getEmployee(id);
  console.log(employee);
  if (!employee) return res.status(404).send(" Employee not found ");
  // if we find the employee , we attach it to the request object
  req.employee = employee;
  next();
});

// UPDATE Employee
router
  .route("/:id")
  .get((req, res) => {
    res.send(req.employee);
  })
  .put(async (req, res) => {
    if (!req.body) return res.status(400).send("Request must have a body");
    const { name, birthday, salary } = req.body;
    if (!name || !birthday || !salary)
      return res
        .status(400)
        .send("Request must have a name,birthday and salary");

    const employee = await updateEmployee({
      id: req.employee.id,
      name,
      birthday,
      salary,
    });
    console.log("updating", employee);
    res.send(employee);
  });

//DELETE EMPLOYEE IN THE DATABASE
router
  .route("/:id")
  .get((req, res) => {
    res.send(req.employee);
  })
  .put(async (req, res) => {
    if (!req.body) return res.status(400).send("Request must have a body");
    const { name, birthday, salary } = req.body;
    if (!name || !birthday || !salary)
      return res
        .status(400)
        .send("Request body must have name, birthday and salary");
    const employee = await updateEmployee({
      id: req.employee.id,
      name,
      birthday,
      salary,
    });
    res.send(employee);
  })
  .delete(async (req, res) => {
    await deleteEmployee(req.employee.id);
    res.sendStatus(204);
  });

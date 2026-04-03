import express from "express";
import {
  createRecord,
  getRecords,
  updateRecord,
  deleteRecord,
    getSummary
} from "../controllers/recordController.js";

import { protect } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

/**
 * @swagger
 * tags:
 *   name: Records
 *   description: Financial records APIs
 */




/**
 * @swagger
 * /api/records/summary:
 *   get:
 *     summary: Get financial summary
 *     tags: [Records]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Summary data
 */
const router = express.Router();



/**
 * @swagger
 * /api/records:
 *   post:
 *     summary: Create a financial record
 *     tags: [Records]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               amount:
 *                 type: number
 *                 example: 5000
 *               type:
 *                 type: string
 *                 example: income
 *               category:
 *                 type: string
 *                 example: salary
 *               notes:
 *                 type: string
 *                 example: Monthly salary
 *     responses:
 *       201:
 *         description: Record created
 */

router.post("/", protect, authorizeRoles("ADMIN", "ANALYST"), createRecord);

/**
 * @swagger
 * /api/records:
 *   get:
 *     summary: Get all records (with filters)
 *     tags: [Records]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: type
 *         schema:
 *           type: string
 *         description: Filter by type (income/expense)
 *       - in: query
 *         name: category
 *         schema:
 *           type: string
 *         description: Filter by category
 *     responses:
 *       200:
 *         description: List of records
 */

router.get("/", protect, getRecords);

/**
 * @swagger
 * /api/records/{id}:
 *   put:
 *     summary: Update a record
 *     tags: [Records]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Record updated
 */

router.put("/:id", protect, authorizeRoles("ADMIN"), updateRecord);
/**
 * @swagger
 * /api/records/{id}:
 *   delete:
 *     summary: Delete a record
 *     tags: [Records]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Record deleted
 */

router.delete("/:id", protect, authorizeRoles("ADMIN"), deleteRecord);
router.get("/summary", protect, getSummary);
export default router;
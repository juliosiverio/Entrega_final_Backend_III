const { Router } = require("express");
const adoptionService = require("../services/adoption.service");

const router = Router();
const VALID_STATUSES = new Set(["pending", "approved", "rejected"]);

const validatePayload = (payload) => {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return "Body must be a JSON object.";
  }
  if (!payload.userId || !payload.petId) {
    return "userId and petId are required.";
  }
  if (payload.status && !VALID_STATUSES.has(payload.status)) {
    return "status must be one of pending, approved or rejected.";
  }
  return null;
};

/**
 * @openapi
 * /api/adoptions:
 *   get:
 *     tags: [Adoptions]
 *     summary: Return all adoptions
 *     responses:
 *       200:
 *         description: List of adoptions
 */
router.get("/", (req, res) => {
  const data = adoptionService.getAll();
  res.status(200).json({ status: "success", payload: data });
});

/**
 * @openapi
 * /api/adoptions/{id}:
 *   get:
 *     tags: [Adoptions]
 *     summary: Return one adoption by id
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Adoption found
 *       404:
 *         description: Adoption not found
 */
router.get("/:id", (req, res) => {
  const { id } = req.params;
  const adoption = adoptionService.getById(id);

  if (!adoption) {
    return res.status(404).json({ status: "error", error: "Adoption not found." });
  }
  return res.status(200).json({ status: "success", payload: adoption });
});

/**
 * @openapi
 * /api/adoptions:
 *   post:
 *     tags: [Adoptions]
 *     summary: Create a new adoption
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [userId, petId]
 *             properties:
 *               userId:
 *                 type: string
 *               petId:
 *                 type: string
 *               status:
 *                 type: string
 *                 enum: [pending, approved, rejected]
 *               notes:
 *                 type: string
 *     responses:
 *       201:
 *         description: Adoption created
 *       400:
 *         description: Invalid request
 *       500:
 *         description: Internal server error
 */
router.post("/", (req, res) => {
  const validationError = validatePayload(req.body);
  if (validationError) {
    return res.status(400).json({ status: "error", error: validationError });
  }

  try {
    const adoption = adoptionService.create(req.body);
    return res.status(201).json({ status: "success", payload: adoption });
  } catch (error) {
    return res.status(500).json({
      status: "error",
      error: "Could not create adoption.",
    });
  }
});

/**
 * @openapi
 * /api/adoptions/{id}:
 *   delete:
 *     tags: [Adoptions]
 *     summary: Delete adoption by id
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Adoption deleted
 *       404:
 *         description: Adoption not found
 */
router.delete("/:id", (req, res) => {
  const { id } = req.params;
  const removed = adoptionService.remove(id);

  if (!removed) {
    return res.status(404).json({ status: "error", error: "Adoption not found." });
  }

  return res.status(200).json({ status: "success", message: "Adoption deleted." });
});

module.exports = router;

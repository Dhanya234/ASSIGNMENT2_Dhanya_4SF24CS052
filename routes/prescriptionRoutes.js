const express = require("express");
const router = express.Router();

const controller = require("../controllers/prescriptionController");

const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");

router.post(
    "/",
    auth,
    role("doctor"),
    controller.createPrescription
);

router.put(
    "/",
    auth,
    role("doctor"),
    controller.updatePrescription
);

router.get(
    "/doctor",
    auth,
    role("doctor"),
    controller.doctorPrescriptions
);

router.get(
    "/patient/:id",
    auth,
    role("patient"),
    controller.patientPrescriptionById
);

router.get(
    "/patient",
    auth,
    role("patient"),
    controller.patientPrescriptions
);

module.exports = router;
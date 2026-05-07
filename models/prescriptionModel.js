const db = require("./db");

exports.createPrescription = (
    doctor_id,
    patient_id,
    medicine,
    dosage,
    notes,
    callback
)=>{
    db.run(
        `INSERT INTO prescriptions
        (doctor_id,patient_id,medicine,dosage,notes)
        VALUES(?,?,?,?,?)`,
        [doctor_id,patient_id,medicine,dosage,notes],
        callback
    );
};

exports.updatePrescription = (
    prescription_id,
    doctor_id,
    medicine,
    dosage,
    notes,
    callback
)=>{
    db.run(
        `UPDATE prescriptions
         SET medicine=?,dosage=?,notes=?
         WHERE id=? AND doctor_id=?`,
        [medicine,dosage,notes,prescription_id,doctor_id],
        callback
    );
};

exports.getDoctorPrescriptions = (doctor_id,callback)=>{
    db.all(
        `SELECT * FROM prescriptions
         WHERE doctor_id=?`,
        [doctor_id],
        callback
    );
};

exports.getPatientPrescriptions = (patient_id,callback)=>{
    db.all(
        `SELECT * FROM prescriptions
         WHERE patient_id=?`,
        [patient_id],
        callback
    );
};

exports.getPatientPrescriptionById = (prescription_id, patient_id, callback)=>{
    db.get(
        `SELECT * FROM prescriptions
         WHERE id=? AND patient_id=?`,
        [prescription_id, patient_id],
        callback
    );
};
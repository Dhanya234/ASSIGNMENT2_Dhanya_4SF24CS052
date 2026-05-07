const prescriptionModel = require("../models/prescriptionModel");

exports.createPrescription = (req,res)=>{

    const {patient_id,medicine,dosage,notes} = req.body;

    prescriptionModel.createPrescription(
        req.user.id,
        patient_id,
        medicine,
        dosage,
        notes,
        (err)=>{
            if(err){
                return res.status(500).json({
                    message: err.message
                });
            }

            res.json({
                message:"Prescription Added"
            });
        }
    );
};

exports.updatePrescription = (req,res)=>{

    const {prescription_id,medicine,dosage,notes} = req.body;

    if(!prescription_id || !medicine || !dosage){
        return res.status(400).json({
            message:"Prescription ID, medicine, and dosage are required"
        });
    }

    prescriptionModel.updatePrescription(
        prescription_id,
        req.user.id,
        medicine,
        dosage,
        notes,
        function(err){
            if(err){
                return res.status(500).json({
                    message: err.message
                });
            }

            if(this.changes === 0){
                return res.status(404).json({
                    message:"Prescription not found or not authorized"
                });
            }

            res.json({
                message:"Prescription Updated"
            });
        }
    );
};

exports.doctorPrescriptions = (req,res)=>{

    prescriptionModel.getDoctorPrescriptions(
        req.user.id,
        (err,data)=>{
            if(err){
                return res.status(500).json({ message: err.message });
            }
            res.json(data);
        }
    );
};

exports.patientPrescriptions = (req,res)=>{

    prescriptionModel.getPatientPrescriptions(
        req.user.id,
        (err,data)=>{
            if(err){
                return res.status(500).json({ message: err.message });
            }
            res.json(data);
        }
    );
};

exports.patientPrescriptionById = (req,res)=>{
    const prescriptionId = req.params.id;

    prescriptionModel.getPatientPrescriptionById(
        prescriptionId,
        req.user.id,
        (err,data)=>{
            if(err){
                return res.status(500).json({ message: err.message });
            }
            if(!data){
                return res.status(403).json({ message: "Access Denied" });
            }
            res.json(data);
        }
    );
};
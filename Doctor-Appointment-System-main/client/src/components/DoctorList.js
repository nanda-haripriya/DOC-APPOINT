import React from "react";
import { useNavigate } from "react-router-dom";
import PropTypes from "prop-types";

const DoctorList = ({ doctor = {} }) => {
  const navigate = useNavigate();
  // log props to help when running the app
  console.log("DoctorList props:", doctor);

  // defensive defaults to avoid runtime errors if data is missing
  const firstName = doctor.firstName || "Unknown";
  const lastName = doctor.lastName || "";
  const specialization = doctor.specialization || "N/A";
  const experience = doctor.experience ?? "N/A";
  // keep supporting existing misspelled field but allow a properly spelled fallback
  const fees =
    doctor.feesPerCunsaltation ?? doctor.feesPerConsultation ?? "N/A";
  const timings =
    Array.isArray(doctor.timings) && doctor.timings.length >= 2
      ? doctor.timings
      : ["N/A", "N/A"];

  return (
    <>
      <div
        className="card m-2"
        style={{ cursor: "pointer" }}
        onClick={() => doctor._id && navigate(`/doctor/book-appointment/${doctor._id}`)}
      >
        <div className="card-header">
          Dr. {firstName} {lastName}
        </div>
        <div className="card-body">
          <p>
            <b>Specialization</b> {specialization}
          </p>
          <p>
            <b>Experience</b> {experience}
          </p>
          <p>
            <b>Fees Per Consultation</b> {fees}
          </p>
          <p>
            <b>Timings</b> {timings[0]} - {timings[1]}
          </p>
        </div>
      </div>
    </>
  );
};

DoctorList.propTypes = {
  doctor: PropTypes.object
};

export default DoctorList;

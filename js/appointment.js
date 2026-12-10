
const form = document.getElementById("appointment-form");

const doctor = document.getElementById("doctor");
const date = document.getElementById("date");
const time = document.getElementById("time");

const summaryDoctor = document.getElementById("summary-doctor");
const summaryDate = document.getElementById("summary-date");
const summaryTime = document.getElementById("summary-time");

// Appointment Summary
doctor.addEventListener("change", () => {
  summaryDoctor.textContent = doctor.value
    ? doctor.options[doctor.selectedIndex].text
    : "Not selected";
});

date.addEventListener("change", () => {
  summaryDate.textContent = date.value || "Not selected";
});

time.addEventListener("change", () => {
  summaryTime.textContent = time.value
    ? time.options[time.selectedIndex].text
    : "Not selected";
});

// Form Submit
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const formData = new FormData(form);

  const appointmentData = {
    doctor: formData.get("doctor"),
    date: formData.get("date"),
    time: formData.get("time"),
    mode: formData.get("mode"),
    patientName: formData.get("patientName"),
    age: Number(formData.get("age")),
    gender: formData.get("gender"),
    phone: formData.get("phone"),
    email: formData.get("email"),
    reason: formData.get("reason")
  };

  console.log("Sending data:", appointmentData);

  try {
    const response = await fetch(
      "https://healthcareplus-2.onrender.com/api/appointments",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(appointmentData)
      }
    );

    const data = await response.json();

    console.log("Backend response:", data);

    if (!response.ok) {
      throw new Error(
        data.message || "Appointment booking failed"
      );
    }

    alert("Appointment booked successfully! 🎉");

    form.reset();

    summaryDoctor.textContent = "Not selected";
    summaryDate.textContent = "Not selected";
    summaryTime.textContent = "Not selected";

  } catch (error) {
    console.error("Fetch Error:", error);

    alert(
      "Failed to book appointment. Please try again."
    );
  }
});

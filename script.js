script.js


document.getElementById("registrationForm").addEventListener("submit", async function (e) {
  e.preventDefault();

  const data = {
    full_name: document.getElementById("full_name").value,
    email_id: document.getElementById("email_id").value,
    phone_num: document.getElementById("phone_num").value,
    gender: document.getElementById("gender").value,
    dob: document.getElementById("dob").value,
    college_name: document.getElementById("college_name").value,
    branch: document.getElementById("branch").value,
    event_name: document.getElementById("event_name").value,
    address: document.getElementById("address").value,
    city: document.getElementById("city").value
  };

  try {
    const response = await fetch("http://localhost:3000/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    });

    const result = await response.json();

    if (response.ok) {
      document.getElementById("msg").style.color = "green";
      document.getElementById("msg").innerText = result.message;
      document.getElementById("registrationForm").reset();
    } else {
      document.getElementById("msg").style.color = "red";
      document.getElementById("msg").innerText = result.message;
    }

  } catch (error) {
    document.getElementById("msg").style.color = "red";
    document.getElementById("msg").innerText = "Error connecting to server";
  }
});

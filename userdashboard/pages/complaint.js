let complaints =
    JSON.parse(localStorage.getItem("complaints")) || [];

displayComplaints();

function submitComplaint() {

    const title =
        document.getElementById("title").value;

    const description =
        document.getElementById("description").value;

    const category =
        document.getElementById("category").value;

    if (
        title === "" ||
        description === "" ||
        category === ""
    ) {
        alert("Please fill all fields");
        return;
    }

    const complaint = {
        id: Date.now(),
        title: title,
        description: description,
        category: category,
        status: "Pending"
    };

    complaints.push(complaint);

    localStorage.setItem(
        "complaints",
        JSON.stringify(complaints)
    );

    showNotification(
        "✅ Complaint Submitted Successfully!"
    );

    displayComplaints();

    document.getElementById("title").value = "";
    document.getElementById("description").value = "";
    document.getElementById("category").value = "";
}

function displayComplaints() {

    const complaintsList =
        document.getElementById("complaintsList");

    complaintsList.innerHTML = "";

    complaints.forEach((complaint) => {

        complaintsList.innerHTML += `

        <div class="complaint-card">

            <h3>${complaint.title}</h3>

            <p>
            <strong>Complaint ID:</strong>
            ${complaint.id}
            </p>

            <p>
            <strong>Category:</strong>
            ${complaint.category}
            </p>

            <p>
            <strong>Description:</strong>
            ${complaint.description}
            </p>

            <p class="status">
            <strong>Status:</strong>
            🟡 ${complaint.status}
            </p>
            <button
class="btn"
onclick="deleteComplaint(${complaint.id})">

Delete Complaint

</button>

</div>

        </div>

        `;

    });
}

function trackComplaint() {

    const id =
        document.getElementById("trackId").value;

    const complaint =
        complaints.find(c => c.id == id);

    const result =
        document.getElementById("statusResult");

    if (complaint) {

        result.innerHTML = `

        <div class="complaint-card">

            <h3>${complaint.title}</h3>

            <p>
            <strong>Complaint ID:</strong>
            ${complaint.id}
            </p>

            <p class="status">
            <strong>Status:</strong>
            🟡 ${complaint.status}
            </p>

        </div>

        `;

    } else {

        result.innerHTML =
        "<p style='text-align:center;color:red;'>❌ Complaint Not Found</p>";
    }
}

function showNotification(message) {

    const notification =
        document.getElementById("notification");

    notification.innerText = message;

    notification.classList.add("success");

    notification.style.display = "block";

    setTimeout(() => {

        notification.style.display = "none";

    }, 3000);
}

window.onload = function() {

    document.getElementById("photo")
    .addEventListener("change", function(event) {

        const file = event.target.files[0];

        if (file) {

            const reader = new FileReader();

            reader.onload = function(e) {

                document.getElementById("preview").src =
                    e.target.result;

            };

            reader.readAsDataURL(file);
        }
    });

};
function deleteComplaint(id) {

    complaints = complaints.filter(
        complaint => complaint.id !== id
    );

    localStorage.setItem(
        "complaints",
        JSON.stringify(complaints)
    );

    displayComplaints();

    showNotification(
        "🗑 Complaint Deleted Successfully!"
    );
}
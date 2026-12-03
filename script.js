const form = document.getElementById("leaveForm");
const leaveTable = document.getElementById("leaveTable");

let leaveRequests = JSON.parse(localStorage.getItem("leaveRequests")) || [];

displayRequests();

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const empName = document.getElementById("empName").value.trim();
    const empId = document.getElementById("empId").value.trim();
    const department = document.getElementById("department").value.trim();
    const leaveType = document.getElementById("leaveType").value;
    const startDate = document.getElementById("startDate").value;
    const endDate = document.getElementById("endDate").value;
    const reason = document.getElementById("reason").value.trim();

    // Date Validation
    if (new Date(endDate) < new Date(startDate)) {
        alert("End Date cannot be before Start Date.");
        return;
    }

    // Generate Unique Request ID
    const requestId = "LR-" + Date.now();

    const leaveRequest = {
        requestId,
        empName,
        empId,
        department,
        leaveType,
        startDate,
        endDate,
        reason,
        status: "Pending"
    };

    leaveRequests.push(leaveRequest);

    saveToLocalStorage();
    displayRequests();

    form.reset();

    alert("Leave Request Submitted Successfully!");
});

function displayRequests() {
    leaveTable.innerHTML = "";

    leaveRequests.forEach((request, index) => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${request.requestId}</td>
            <td>${request.empName}</td>
            <td>${request.empId}</td>
            <td>${request.department}</td>
            <td>${request.leaveType}</td>
            <td>${request.startDate}</td>
            <td>${request.endDate}</td>
            <td>${request.reason}</td>
            <td class="${request.status.toLowerCase()}">
                ${request.status}
            </td>
            <td>
                <button onclick="approveRequest(${index})">
                    Approve
                </button>
                <button onclick="rejectRequest(${index})">
                    Reject
                </button>
            </td>
        `;

        leaveTable.appendChild(row);
    });
}

function approveRequest(index) {
    leaveRequests[index].status = "Approved";

    saveToLocalStorage();
    displayRequests();
}

function rejectRequest(index) {
    leaveRequests[index].status = "Rejected";

    saveToLocalStorage();
    displayRequests();
}

function saveToLocalStorage() {
    localStorage.setItem(
        "leaveRequests",
        JSON.stringify(leaveRequests)
    );
}
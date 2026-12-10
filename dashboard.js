
// HUDUMACONNECT ADMIN DASHBOARD

// Get saved providers and bookings
const providers = JSON.parse(
    localStorage.getItem("hudumaProviders") || "[]"
);

const bookings = JSON.parse(
    localStorage.getItem("hudumaBookings") || "[]"
);

// Display dashboard statistics
document.getElementById("provider-count").textContent =
    providers.length;

document.getElementById("booking-count").textContent =
    bookings.length;

document.getElementById("pending-count").textContent =
    bookings.filter(booking => booking.status === "Pending").length;


// Display registered providers
const providersList = document.getElementById("providers-list");

if (providers.length === 0) {
    providersList.textContent = "No providers registered yet.";
} else {
    providersList.innerHTML = "";

    providers.forEach(provider => {
        const item = document.createElement("div");
        item.className = "dashboard-item";

        const details = document.createElement("p");
        details.textContent =
            `Name: ${provider.name} | Service: ${provider.service} | Location: ${provider.location} | Phone: ${provider.phone} | Price: KSh ${provider.price}`;

        item.appendChild(details);
        providersList.appendChild(item);
    });
}


// Display customer bookings
const bookingsList = document.getElementById("bookings-list");

if (bookings.length === 0) {
    bookingsList.textContent = "No bookings received yet.";
} else {
    bookingsList.innerHTML = "";

    bookings.forEach((booking, index) => {
        const item = document.createElement("div");
        item.className = "dashboard-item";

        const details = document.createElement("p");
        details.textContent =
            `Customer: ${booking.name} | Phone: ${booking.phone} | Service: ${booking.service} | Location: ${booking.location} | Date: ${booking.date} | Status: ${booking.status}`;

        const description = document.createElement("p");
        description.textContent =
            "Details: " + booking.description;

        const approveButton = document.createElement("button");
        approveButton.textContent = "Approve Booking";

        approveButton.addEventListener("click", function() {
            updateBookingStatus(index, "Approved");
        });

        const rejectButton = document.createElement("button");
        rejectButton.textContent = "Reject Booking";

        rejectButton.addEventListener("click", function() {
            updateBookingStatus(index, "Rejected");
        });

        item.append(details, description, approveButton, rejectButton);
        bookingsList.appendChild(item);
    });
}


// Update booking status
function updateBookingStatus(index, newStatus) {
    bookings[index].status = newStatus;

    localStorage.setItem(
        "hudumaBookings",
        JSON.stringify(bookings)
    );

    alert("Booking status updated to " + newStatus + "!");

    location.reload();
}

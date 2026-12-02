const parkingSlots = [
    { id: "P-01", status: "available" },
    { id: "P-02", status: "occupied" },
    { id: "P-03", status: "available" },
    { id: "P-04", status: "available" },
    { id: "P-05", status: "occupied" },
    { id: "P-06", status: "available" },
    { id: "P-07", status: "available" },
    { id: "P-08", status: "occupied" },
    { id: "P-09", status: "available" },
    { id: "P-10", status: "available" },
    { id: "P-11", status: "occupied" },
    { id: "P-12", status: "available" }
];

let currentLang = "th";
let selectedSlotId = null;

const parkingGrid = document.getElementById("parkingGrid");
const availableCounter = document.getElementById("availableCounter");
const selectedSlotInput = document.getElementById("selectedSlotInput");
const reservationForm = document.getElementById("reservationForm");
const ticketResult = document.getElementById("ticketResult");
const langToggle = document.getElementById("langToggle");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

function renderSlots() {
    parkingGrid.innerHTML = "";

    const freeCount = parkingSlots.filter(s => s.status === "available").length;
    availableCounter.textContent = currentLang === "th"
        ? `ว่าง ${freeCount} / ${parkingSlots.length} ช่อง`
        : `${freeCount} / ${parkingSlots.length} Available`;

    parkingSlots.forEach(slot => {
        const slotDiv = document.createElement("div");
        slotDiv.classList.add("slot");

        if (slot.status === "occupied") {
            slotDiv.classList.add("occupied");
        } else if (slot.id === selectedSlotId) {
            slotDiv.classList.add("selected");
        } else {
            slotDiv.classList.add("available");
        }

        const statusText = getStatusLabel(slot.status, slot.id === selectedSlotId);
        slotDiv.innerHTML = `${slot.id}<small>${statusText}</small>`;

        if (slot.status === "available") {
            slotDiv.addEventListener("click", () => {
                selectedSlotId = slot.id;
                selectedSlotInput.value = slot.id;
                renderSlots();
            });
        }

        parkingGrid.appendChild(slotDiv);
    });
}

function getStatusLabel(status, isSelected) {
    if (status === "occupied") {
        return currentLang === "th" ? "ไม่ว่าง" : "Occupied";
    }
    if (isSelected) {
        return currentLang === "th" ? "เลือกแล้ว" : "Selected";
    }
    return currentLang === "th" ? "ว่าง" : "Available";
}

reservationForm.addEventListener("submit", (e) => {
    e.preventDefault();

    if (!selectedSlotId) {
        alert(currentLang === "th"
            ? "กรุณาคลิกเลือกช่องจอดสีเขียวที่ว่างอยู่ก่อนครับ"
            : "Please select an available green parking slot first.");
        return;
    }

    const userName = document.getElementById("userName").value.trim();
    const licensePlate = document.getElementById("licensePlate").value.trim();
    const timeSlot = document.getElementById("timeSlot").value;

    const slotObj = parkingSlots.find(s => s.id === selectedSlotId);
    if (slotObj) {
        slotObj.status = "occupied";
    }

    const refCode = "UP-" + Math.floor(100000 + Math.random() * 900000);

    ticketResult.classList.remove("hidden");
    if (currentLang === "th") {
        ticketResult.innerHTML = `
            <strong>จองที่จอดรถสำเร็จ! (รหัส: ${refCode})</strong><br>
            ช่องจอด: <b>${selectedSlotId}</b> | ทะเบียน: <b>${licensePlate}</b><br>
            ผู้จอง: ${userName}<br>
            เวลา: ${timeSlot}
        `;
    } else {
        ticketResult.innerHTML = `
            <strong>Reservation Confirmed! (Ref: ${refCode})</strong><br>
            Slot: <b>${selectedSlotId}</b> | Plate: <b>${licensePlate}</b><br>
            Name: ${userName}<br>
            Time: ${timeSlot}
        `;
    }

    selectedSlotId = null;
    reservationForm.reset();
    renderSlots();
});

langToggle.addEventListener("click", () => {
    currentLang = currentLang === "th" ? "en" : "th";
    document.documentElement.lang = currentLang;

    document.querySelectorAll("[data-th][data-en]").forEach(el => {
        el.textContent = el.getAttribute(`data-${currentLang}`);
    });

    selectedSlotInput.placeholder = currentLang === "th"
        ? "-- กรุณาคลิกเลือกช่องจอด --"
        : "-- Click a slot on the left --";

    renderSlots();
});

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

renderSlots();

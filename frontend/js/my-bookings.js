
// Display bookings on the My Bookings page

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

async function renderBookings() {
  const container = document.getElementById("bookings-list");
  const bookings = await getBookings();
  const rooms = await getRooms();

  if (bookings.length === 0) {
    container.innerHTML = "<p>No bookings found.</p>";
    return;
  }

  container.innerHTML = bookings.map(booking => {
    const room = rooms.find(r => r.id === booking.roomId);
    const roomName = room ? room.name : booking.roomId;

    return `
      <div class="booking-item">
        <div>
          <h3>${escapeHtml(roomName)}</h3>
          <p>Club: ${escapeHtml(booking.clubName)}</p>
          <p>Date: ${escapeHtml(booking.date)}</p>
          <p>Time: ${escapeHtml(booking.startTime)} - ${escapeHtml(booking.endTime)}</p>
          <p>Purpose: ${escapeHtml(booking.purpose)}</p>
        </div>
        <button data-id="${escapeHtml(booking.id)}">Cancel</button>
      </div>
    `;
  }).join("");

  const buttons = container.querySelectorAll("button");

  for (const button of buttons) {
    button.addEventListener("click", () => {
      handleCancelClick(button.dataset.id);
    });
  }
}

// Cancel a booking and update the page
async function handleCancelClick(bookingId) {
  await deleteBooking(bookingId);
  renderBookings();
}

document.addEventListener("DOMContentLoaded", renderBookings);

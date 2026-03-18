checkAuth();
const user = getUserInfo();

function showSection(section) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
  document.getElementById(section).classList.add('active');
  event.target.classList.add('active');
}

function openModal(modalId) {
  if (modalId === 'amenityModal') {
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('booking_date').setAttribute('min', today);
  }
  document.getElementById(modalId).style.display = 'block';
}

function closeModal(modalId) {
  document.getElementById(modalId).style.display = 'none';
}

async function loadProfile() {
  try {
    const profile = await apiCall('/resident/profile');
    document.getElementById('userName').textContent = profile.name;
    document.getElementById('apartmentNumber').textContent = profile.apartmentNumber || 'N/A';
    
    document.getElementById('profileInfo').innerHTML = `
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 20px;">
        <div>
          <p style="color: var(--text-light); font-size: 14px; margin-bottom: 4px;">Full Name</p>
          <p style="font-size: 18px; font-weight: 600;">${profile.name}</p>
        </div>
        <div>
          <p style="color: var(--text-light); font-size: 14px; margin-bottom: 4px;">Email Address</p>
          <p style="font-size: 18px; font-weight: 600;">${profile.email}</p>
        </div>
        <div>
          <p style="color: var(--text-light); font-size: 14px; margin-bottom: 4px;">Phone Number</p>
          <p style="font-size: 18px; font-weight: 600;">${profile.phone}</p>
        </div>
        <div>
          <p style="color: var(--text-light); font-size: 14px; margin-bottom: 4px;">Apartment Number</p>
          <p style="font-size: 18px; font-weight: 600;">${profile.apartmentNumber}</p>
        </div>
        <div>
          <p style="color: var(--text-light); font-size: 14px; margin-bottom: 4px;">Floor Number</p>
          <p style="font-size: 18px; font-weight: 600;">${profile.floorNumber}</p>
        </div>
        <div>
          <p style="color: var(--text-light); font-size: 14px; margin-bottom: 4px;">Join Date</p>
          <p style="font-size: 18px; font-weight: 600;">${new Date(profile.createdAt).toLocaleDateString()}</p>
        </div>
      </div>
    `;
  } catch (error) {
    console.error('Error loading profile');
  }
}

async function loadAmenities() {
  try {
    const bookings = await apiCall('/amenity/my-bookings');
    const tbody = document.getElementById('amenitiesTable');
    tbody.innerHTML = bookings.map(booking => `
      <tr>
        <td>${booking.amenityType}</td>
        <td>${new Date(booking.bookingDate).toLocaleDateString()}</td>
        <td>${booking.timeSlot}</td>
        <td>${booking.duration}h</td>
        <td><span class="badge badge-${booking.status.toLowerCase()}">${booking.status}</span></td>
        <td>
          ${booking.status === 'Pending' ? `
            <button class="btn btn-small btn-danger" onclick="cancelBooking('${booking._id}')">Cancel</button>
          ` : '-'}
        </td>
      </tr>
    `).join('');
  } catch (error) {
    console.error('Error loading amenities');
  }
}

async function loadMaintenance() {
  try {
    const requests = await apiCall('/maintenance/my-requests');
    document.getElementById('myRequests').textContent = requests.filter(r => r.status !== 'Completed').length;
    
    const tbody = document.getElementById('maintenanceTable');
    tbody.innerHTML = requests.map(req => `
      <tr>
        <td>${req.issue_type}</td>
        <td>${req.description}</td>
        <td><span class="badge badge-${req.status.toLowerCase().replace(' ', '-')}">${req.status}</span></td>
        <td>${formatDate(req.request_date)}</td>
        <td>
          ${req.rating ? '⭐'.repeat(req.rating) : '-'}
        </td>
        <td>
          ${req.status === 'Completed' && !req.rating ? `
            <button class="btn btn-small btn-warning" onclick="openRatingModal('${req._id}')">Rate</button>
          ` : '-'}
        </td>
      </tr>
    `).join('');
  } catch (error) {
    console.error('Error loading maintenance');
  }
}

async function loadBills() {
  try {
    const bills = await apiCall('/bill/my-bills');
    const unpaid = bills.filter(b => b.status === 'Unpaid').length;
    document.getElementById('unpaidBills').textContent = unpaid;
    
    const tbody = document.getElementById('billsTable');
    tbody.innerHTML = bills.map(bill => `
      <tr style="background: ${bill.status === 'Unpaid' ? 'var(--danger-light)' : 'var(--success-light)'}">
        <td>${bill.billType}</td>
        <td><strong>₹${bill.amount}</strong></td>
        <td>${new Date(bill.dueDate).toLocaleDateString()}</td>
        <td>${bill.description || '-'}</td>
        <td><span class="badge badge-${bill.status.toLowerCase()}">${bill.status}</span></td>
      </tr>
    `).join('');
  } catch (error) {
    console.error('Error loading bills');
  }
}

async function loadVisitors() {
  try {
    const visitors = await apiCall('/visitor/pending');
    document.getElementById('pendingVisitors').textContent = visitors.length;
    
    const allVisitors = await apiCall('/visitor/my-visitors');
    const tbody = document.getElementById('visitorsTable');
    tbody.innerHTML = allVisitors.map(vis => `
      <tr>
        <td>${vis.visitor_name}</td>
        <td>${vis.phone}</td>
        <td>${formatDate(vis.check_in_time)}</td>
        <td><span class="badge badge-${vis.request_status.toLowerCase()}">${vis.request_status}</span></td>
        <td>
          ${vis.request_status === 'Pending' ? `
            <button class="btn btn-small btn-success" onclick="approveVisitor('${vis._id}')">Approve</button>
            <button class="btn btn-small btn-danger" onclick="rejectVisitor('${vis._id}')">Reject</button>
          ` : '-'}
        </td>
      </tr>
    `).join('');
  } catch (error) {
    console.error('Error loading visitors');
  }
}

async function loadNotifications() {
  try {
    const notifications = await apiCall('/notification/my-notifications');
    const container = document.getElementById('notificationsContainer');
    
    if (notifications.length === 0) {
      container.innerHTML = '<p style="text-align: center; color: var(--text-light); padding: 40px;">No notifications</p>';
      return;
    }
    
    container.innerHTML = notifications.map(notif => `
      <div style="background: ${notif.isRead ? 'white' : 'var(--primary-light)'}; padding: 20px; border-radius: 12px; margin-bottom: 16px; border-left: 4px solid var(--primary);">
        <h4 style="margin-bottom: 8px;">${notif.title}</h4>
        <p style="color: var(--text); margin-bottom: 8px;">${notif.message}</p>
        <p style="font-size: 12px; color: var(--text-light);">${formatDate(notif.createdAt)}</p>
        ${!notif.isRead ? `<button class="btn btn-small" onclick="markAsRead('${notif._id}')" style="margin-top: 8px;">Mark as Read</button>` : ''}
      </div>
    `).join('');
  } catch (error) {
    console.error('Error loading notifications');
  }
}

// Form Submissions
document.getElementById('amenityForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  try {
    await apiCall('/amenity', 'POST', {
      residentId: user.id || user._id,
      residentName: user.name,
      apartmentNumber: user.apartmentNumber,
      amenityType: document.getElementById('amenity_type').value,
      bookingDate: document.getElementById('booking_date').value,
      timeSlot: document.getElementById('time_slot').value,
      duration: parseInt(document.getElementById('duration').value),
      purpose: document.getElementById('purpose').value
    });
    showNotification('Amenity booking submitted for approval');
    closeModal('amenityModal');
    e.target.reset();
    loadAmenities();
  } catch (error) {}
});

document.getElementById('maintenanceForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  try {
    await apiCall('/maintenance', 'POST', {
      issue_type: document.getElementById('issue_type').value,
      description: document.getElementById('description').value
    });
    showNotification('Maintenance request submitted to floor staff');
    closeModal('maintenanceModal');
    e.target.reset();
    loadMaintenance();
  } catch (error) {}
});

document.getElementById('ratingForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const requestId = document.getElementById('rating_request_id').value;
  try {
    await apiCall(`/maintenance/${requestId}/rate`, 'PUT', {
      rating: parseInt(document.getElementById('rating').value),
      feedback: document.getElementById('feedback').value
    });
    showNotification('Rating submitted successfully');
    closeModal('ratingModal');
    e.target.reset();
    loadMaintenance();
  } catch (error) {}
});

// Actions
async function cancelBooking(id) {
  if (confirm('Cancel this booking?')) {
    try {
      await apiCall(`/amenity/${id}`, 'DELETE');
      showNotification('Booking cancelled');
      loadAmenities();
    } catch (error) {}
  }
}

async function approveVisitor(id) {
  try {
    await apiCall(`/visitor/${id}/status`, 'PUT', { request_status: 'Approved' });
    showNotification('Visitor approved');
    loadVisitors();
  } catch (error) {}
}

async function rejectVisitor(id) {
  try {
    await apiCall(`/visitor/${id}/status`, 'PUT', { request_status: 'Rejected' });
    showNotification('Visitor rejected');
    loadVisitors();
  } catch (error) {}
}

function openRatingModal(requestId) {
  document.getElementById('rating_request_id').value = requestId;
  openModal('ratingModal');
}

async function markAsRead(id) {
  try {
    await apiCall(`/notification/${id}/read`, 'PUT');
    loadNotifications();
  } catch (error) {}
}

// Auto-refresh
setInterval(() => {
  loadVisitors();
  loadNotifications();
}, 30000);

// Initial Load
loadProfile();
loadAmenities();
loadMaintenance();
loadBills();
loadVisitors();
loadNotifications();

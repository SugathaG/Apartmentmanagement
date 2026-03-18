checkAuth();

function showSection(section) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
  document.getElementById(section).classList.add('active');
  event.target.classList.add('active');
}

function openModal(modalId) {
  if (modalId === 'billModal') loadResidentsForBill();
  document.getElementById(modalId).style.display = 'block';
}

function closeModal(modalId) {
  document.getElementById(modalId).style.display = 'none';
}

async function loadStats() {
  try {
    const [apartments, residents, maintenance, security] = await Promise.all([
      apiCall('/apartment'),
      apiCall('/resident'),
      apiCall('/maintenance'),
      apiCall('/security')
    ]);

    document.getElementById('totalApartments').textContent = apartments.length;
    document.getElementById('totalResidents').textContent = residents.length;
    document.getElementById('pendingRequests').textContent = 
      maintenance.filter(m => m.status === 'Pending').length;
    document.getElementById('totalSecurity').textContent = security.length;
  } catch (error) {
    console.error('Error loading stats');
  }
}

async function loadApartments() {
  try {
    const [apartments, residents] = await Promise.all([
      apiCall('/apartment'),
      apiCall('/resident')
    ]);
    
    const tbody = document.getElementById('apartmentsTable');
    tbody.innerHTML = apartments.map(apt => {
      const resident = residents.find(r => r.apartmentNumber === apt.apartment_number);
      const isOccupied = resident ? true : false;
      
      return `
        <tr style="background: ${isOccupied ? 'var(--success-light)' : 'var(--warning-light)'}">
          <td><strong>${apt.apartment_number}</strong></td>
          <td>${apt.floor}</td>
          <td>${apt.type}</td>
          <td><span class="badge badge-${isOccupied ? 'occupied' : 'vacant'}">${isOccupied ? 'Occupied' : 'Vacant'}</span></td>
          <td>${resident ? resident.name : '-'}</td>
          <td>${resident ? new Date(resident.createdAt).toLocaleDateString() : '-'}</td>
          <td>
            <button class="btn btn-small btn-danger" onclick="deleteApartment('${apt._id}')">Delete</button>
          </td>
        </tr>
      `;
    }).join('');
  } catch (error) {
    console.error('Error loading apartments');
  }
}

async function loadResidents() {
  try {
    const residents = await apiCall('/resident');
    const tbody = document.getElementById('residentsTable');
    tbody.innerHTML = residents.map(res => `
      <tr>
        <td>${res.name}</td>
        <td>${res.email}</td>
        <td>${res.phone}</td>
        <td>${res.apartmentNumber}</td>
        <td>${res.floorNumber}</td>
        <td>
          <button class="btn btn-small btn-success" onclick="openBillForResident('${res._id}')">Create Bill</button>
          <button class="btn btn-small btn-danger" onclick="deleteResident('${res._id}')">Delete</button>
        </td>
      </tr>
    `).join('');
  } catch (error) {
    console.error('Error loading residents');
  }
}

async function loadMaintenance() {
  try {
    const requests = await apiCall('/maintenance');
    const tbody = document.getElementById('maintenanceTable');
    tbody.innerHTML = requests.map(req => `
      <tr>
        <td>${req.resident_id?.name || 'N/A'}</td>
        <td>${req.issue_type}</td>
        <td>${req.description}</td>
        <td><span class="badge badge-${req.status.toLowerCase().replace(' ', '-')}">${req.status}</span></td>
        <td>${formatDate(req.request_date)}</td>
        <td>
          <select onchange="updateMaintenanceStatus('${req._id}', this.value)">
            <option value="Pending" ${req.status === 'Pending' ? 'selected' : ''}>Pending</option>
            <option value="In Progress" ${req.status === 'In Progress' ? 'selected' : ''}>In Progress</option>
            <option value="Completed" ${req.status === 'Completed' ? 'selected' : ''}>Completed</option>
          </select>
        </td>
      </tr>
    `).join('');
  } catch (error) {
    console.error('Error loading maintenance');
  }
}

async function loadSecurity() {
  try {
    const security = await apiCall('/security');
    const tbody = document.getElementById('securityTable');
    tbody.innerHTML = security.map(sec => `
      <tr>
        <td>${sec.name}</td>
        <td>${sec.phone}</td>
        <td>
          <input type="text" value="${sec.shift_time || ''}" 
                 placeholder="e.g., 9AM-5PM" 
                 onchange="updateSecurity('${sec._id}', 'shift_time', this.value)">
        </td>
        <td>
          <input type="text" value="${sec.gate_number || ''}" 
                 placeholder="e.g., Gate 1" 
                 onchange="updateSecurity('${sec._id}', 'gate_number', this.value)">
        </td>
        <td>
          <button class="btn btn-small btn-danger" onclick="deleteSecurity('${sec._id}')">Delete</button>
        </td>
      </tr>
    `).join('');
  } catch (error) {
    console.error('Error loading security');
  }
}

async function loadMaintenanceStaff() {
  try {
    const staff = await apiCall('/maintenance-staff');
    const tbody = document.getElementById('maintenanceStaffTable');
    tbody.innerHTML = staff.map(s => `
      <tr>
        <td>${s.name}</td>
        <td>${s.phone}</td>
        <td>${s.email}</td>
        <td>
          <input type="number" value="${s.floorNumber || ''}" 
                 placeholder="Assign floor" 
                 onchange="updateMaintenanceStaff('${s._id}', 'floorNumber', parseInt(this.value))">
        </td>
        <td>
          <input type="date" value="${s.assignedDate ? s.assignedDate.split('T')[0] : ''}" 
                 onchange="updateMaintenanceStaff('${s._id}', 'assignedDate', this.value)">
        </td>
        <td>
          <button class="btn btn-small btn-danger" onclick="deleteMaintenanceStaff('${s._id}')">Delete</button>
        </td>
      </tr>
    `).join('');
  } catch (error) {
    console.error('Error loading maintenance staff');
  }
}

async function loadBills() {
  try {
    const bills = await apiCall('/bill');
    const tbody = document.getElementById('billsTable');
    tbody.innerHTML = bills.map(bill => `
      <tr>
        <td>${bill.residentId?.name || 'N/A'}</td>
        <td>${bill.floorNumber}</td>
        <td>${bill.billType}</td>
        <td>₹${bill.amount}</td>
        <td>${new Date(bill.dueDate).toLocaleDateString()}</td>
        <td><span class="badge badge-${bill.status.toLowerCase()}">${bill.status}</span></td>
        <td>
          <select onchange="updateBillStatus('${bill._id}', this.value)">
            <option value="Unpaid" ${bill.status === 'Unpaid' ? 'selected' : ''}>Unpaid</option>
            <option value="Paid" ${bill.status === 'Paid' ? 'selected' : ''}>Paid</option>
          </select>
        </td>
      </tr>
    `).join('');
  } catch (error) {
    console.error('Error loading bills');
  }
}

async function loadLeaves() {
  try {
    const leaves = await apiCall('/leave');
    const tbody = document.getElementById('leavesTable');
    tbody.innerHTML = leaves.map(leave => `
      <tr>
        <td>${leave.staffName}</td>
        <td>${leave.staffType}</td>
        <td>${new Date(leave.startDate).toLocaleDateString()}</td>
        <td>${new Date(leave.endDate).toLocaleDateString()}</td>
        <td>${leave.reason}</td>
        <td><span class="badge badge-${leave.status.toLowerCase()}">${leave.status}</span></td>
        <td>
          ${leave.status === 'Pending' ? `
            <button class="btn btn-small btn-success" onclick="updateLeaveStatus('${leave._id}', 'Approved')">Approve</button>
            <button class="btn btn-small btn-danger" onclick="updateLeaveStatus('${leave._id}', 'Rejected')">Reject</button>
          ` : leave.status}
        </td>
      </tr>
    `).join('');
  } catch (error) {
    console.error('Error loading leaves');
  }
}

async function loadVisitors() {
  try {
    const visitors = await apiCall('/visitor');
    const tbody = document.getElementById('visitorsTable');
    tbody.innerHTML = visitors.map(vis => `
      <tr>
        <td>${vis.visitor_name}</td>
        <td>${vis.phone}</td>
        <td>${vis.resident_id?.name || 'N/A'}</td>
        <td><span class="badge badge-${vis.request_status.toLowerCase()}">${vis.request_status}</span></td>
        <td>${formatDate(vis.check_in_time)}</td>
        <td>${vis.check_out_time ? formatDate(vis.check_out_time) : 'N/A'}</td>
      </tr>
    `).join('');
  } catch (error) {
    console.error('Error loading visitors');
  }
}

async function loadAmenities() {
  try {
    const bookings = await apiCall('/amenity');
    const tbody = document.getElementById('amenitiesTable');
    tbody.innerHTML = bookings.map(booking => `
      <tr>
        <td>${booking.residentName}</td>
        <td>${booking.apartmentNumber}</td>
        <td>${booking.amenityType}</td>
        <td>${new Date(booking.bookingDate).toLocaleDateString()}</td>
        <td>${booking.timeSlot}</td>
        <td>${booking.duration}h</td>
        <td><span class="badge badge-${booking.status.toLowerCase()}">${booking.status}</span></td>
        <td>
          ${booking.status === 'Pending' ? `
            <button class="btn btn-small btn-success" onclick="updateAmenityStatus('${booking._id}', 'Approved')">Approve</button>
            <button class="btn btn-small btn-danger" onclick="updateAmenityStatus('${booking._id}', 'Rejected')">Reject</button>
          ` : booking.status}
        </td>
      </tr>
    `).join('');
  } catch (error) {
    console.error('Error loading amenities');
  }
}

async function loadResidentsForBill() {
  try {
    const residents = await apiCall('/resident');
    const select = document.getElementById('bill_resident');
    select.innerHTML = '<option value="">Select Resident</option>' + 
      residents.map(res => 
        `<option value="${res._id}" data-floor="${res.floorNumber}">${res.name} - Apt ${res.apartmentNumber}</option>`
      ).join('');
  } catch (error) {
    console.error('Error loading residents');
  }
}

async function loadRecipients() {
  const type = document.getElementById('notif_type').value;
  const group = document.getElementById('recipientGroup');
  const select = document.getElementById('notif_recipient');
  
  if (type === 'individual') {
    group.classList.remove('hidden');
    try {
      const [residents, security, maintenance] = await Promise.all([
        apiCall('/resident'),
        apiCall('/security'),
        apiCall('/maintenance-staff')
      ]);
      
      select.innerHTML = '<option value="">Select User</option>' +
        '<optgroup label="Residents">' + residents.map(r => `<option value="resident:${r._id}">${r.name}</option>`).join('') + '</optgroup>' +
        '<optgroup label="Security">' + security.map(s => `<option value="security:${s._id}">${s.name}</option>`).join('') + '</optgroup>' +
        '<optgroup label="Maintenance">' + maintenance.map(m => `<option value="maintenance:${m._id}">${m.name}</option>`).join('') + '</optgroup>';
    } catch (error) {
      console.error('Error loading recipients');
    }
  } else {
    group.classList.add('hidden');
  }
}

function openBillForResident(residentId) {
  openModal('billModal');
  setTimeout(() => {
    document.getElementById('bill_resident').value = residentId;
  }, 100);
}

// Form Submissions
document.getElementById('apartmentForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  try {
    await apiCall('/apartment', 'POST', {
      apartment_number: document.getElementById('apt_number').value,
      floor: document.getElementById('apt_floor').value,
      type: document.getElementById('apt_type').value,
      status: document.getElementById('apt_status').value
    });
    showNotification('Apartment added successfully');
    closeModal('apartmentModal');
    e.target.reset();
    loadApartments();
    loadStats();
  } catch (error) {}
});

document.getElementById('securityForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  try {
    await apiCall('/security', 'POST', {
      name: document.getElementById('sec_name').value,
      phone: document.getElementById('sec_phone').value,
      shift_time: document.getElementById('sec_shift').value,
      gate_number: document.getElementById('sec_gate').value,
      password: document.getElementById('sec_password').value
    });
    showNotification('Security staff added successfully');
    closeModal('securityModal');
    e.target.reset();
    loadSecurity();
    loadStats();
  } catch (error) {}
});

document.getElementById('billForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const residentSelect = document.getElementById('bill_resident');
  const selectedOption = residentSelect.options[residentSelect.selectedIndex];
  const floorNumber = selectedOption.getAttribute('data-floor');
  
  try {
    await apiCall('/bill', 'POST', {
      residentId: residentSelect.value,
      floorNumber: parseInt(floorNumber),
      billType: document.getElementById('bill_type').value,
      amount: parseFloat(document.getElementById('bill_amount').value),
      description: document.getElementById('bill_description').value,
      dueDate: document.getElementById('bill_due').value
    });
    showNotification('Bill created successfully');
    closeModal('billModal');
    e.target.reset();
    loadBills();
  } catch (error) {}
});

document.getElementById('notificationForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const type = document.getElementById('notif_type').value;
  let data = {
    title: document.getElementById('notif_title').value,
    message: document.getElementById('notif_message').value,
    recipientType: type
  };
  
  if (type === 'individual') {
    const recipient = document.getElementById('notif_recipient').value;
    if (!recipient) {
      showNotification('Please select a recipient', 'error');
      return;
    }
    const [recipientType, recipientId] = recipient.split(':');
    data.recipientType = recipientType;
    data.recipientId = recipientId;
  }
  
  try {
    await apiCall('/notification', 'POST', data);
    showNotification('Notification sent successfully');
    e.target.reset();
    document.getElementById('recipientGroup').classList.add('hidden');
  } catch (error) {}
});

// Update Functions
async function updateSecurity(id, field, value) {
  if (!value) return;
  try {
    await apiCall(`/security/${id}`, 'PUT', { [field]: value });
    showNotification('Security staff updated');
  } catch (error) {}
}

async function updateMaintenanceStaff(id, field, value) {
  if (!value) return;
  try {
    await apiCall(`/maintenance-staff/${id}`, 'PUT', { [field]: value });
    showNotification('Maintenance staff updated');
  } catch (error) {}
}

async function updateMaintenanceStatus(id, status) {
  try {
    await apiCall(`/maintenance/${id}`, 'PUT', { status });
    showNotification('Status updated');
    loadMaintenance();
    loadStats();
  } catch (error) {}
}

async function updateBillStatus(id, status) {
  try {
    await apiCall(`/bill/${id}`, 'PUT', { status });
    showNotification('Bill status updated');
    loadBills();
  } catch (error) {}
}

async function updateLeaveStatus(id, status) {
  try {
    await apiCall(`/leave/${id}`, 'PUT', { status });
    showNotification(`Leave ${status.toLowerCase()}`);
    loadLeaves();
  } catch (error) {}
}

async function updateAmenityStatus(id, status) {
  try {
    await apiCall(`/amenity/${id}`, 'PUT', { status });
    showNotification(`Booking ${status.toLowerCase()}`);
    loadAmenities();
  } catch (error) {}
}

// Delete Functions
async function deleteApartment(id) {
  if (confirm('Delete this apartment?')) {
    try {
      await apiCall(`/apartment/${id}`, 'DELETE');
      showNotification('Apartment deleted');
      loadApartments();
      loadStats();
    } catch (error) {}
  }
}

async function deleteResident(id) {
  if (confirm('Delete this resident?')) {
    try {
      await apiCall(`/resident/${id}`, 'DELETE');
      showNotification('Resident deleted');
      loadResidents();
      loadStats();
    } catch (error) {}
  }
}

async function deleteSecurity(id) {
  if (confirm('Delete this security staff?')) {
    try {
      await apiCall(`/security/${id}`, 'DELETE');
      showNotification('Security staff deleted');
      loadSecurity();
      loadStats();
    } catch (error) {}
  }
}

async function deleteMaintenanceStaff(id) {
  if (confirm('Delete this maintenance staff?')) {
    try {
      await apiCall(`/maintenance-staff/${id}`, 'DELETE');
      showNotification('Maintenance staff deleted');
      loadMaintenanceStaff();
    } catch (error) {}
  }
}

// Initial Load
loadStats();
loadApartments();
loadResidents();
loadMaintenance();
loadSecurity();
loadMaintenanceStaff();
loadLeaves();
loadVisitors();
loadAmenities();

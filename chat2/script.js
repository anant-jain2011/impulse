// Leave Group Modal Functionality
document.querySelector('.dropdown-item.danger').addEventListener('click', function() {
  document.getElementById('leaveGroupModal').classList.add('active');
});

document.querySelector('.modal-close').addEventListener('click', function() {
  document.getElementById('leaveGroupModal').classList.remove('active');
});

document.querySelector('.btn-cancel').addEventListener('click', function() {
  document.getElementById('leaveGroupModal').classList.remove('active');
});

// Handle leave group action
document.querySelector('.btn-danger').addEventListener('click', function() {
  // Add your leave group logic here
  console.log('Leaving group...');
  document.getElementById('leaveGroupModal').classList.remove('active');
  
  // Optional: Show success message
  alert('You have left the group');
});

// Simple frontend-only course enrollment app (fixed templating)
const form = document.getElementById('enrollForm');
const tableBody = document.querySelector('#enrollTable tbody');
const searchInput = document.getElementById('search');
const filterDept = document.getElementById('filterDept');
const clearBtn = document.getElementById('clearBtn');

let records = JSON.parse(localStorage.getItem('enrollments') || '[]');

function save(){ localStorage.setItem('enrollments', JSON.stringify(records)); }
function render(){
  tableBody.innerHTML = '';
  const q = (searchInput.value || '').toLowerCase();
  const deptFilter = filterDept.value;
  const filtered = records.filter(r => {
    const matchesQ = [r.name, r.email, r.course].join(' ').toLowerCase().includes(q);
    const matchesDept = deptFilter ? r.department === deptFilter : true;
    return matchesQ && matchesDept;
  });
  filtered.forEach((r,i) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${i+1}</td>
      <td>${r.name}</td>
      <td>${r.email}</td>
      <td>${r.department}</td>
      <td>${r.course}</td>
      <td><button class="remove" data-id="${r.id}">Remove</button></td>
    `;
    tableBody.appendChild(tr);
  });
  document.querySelectorAll('.remove').forEach(btn => {
    btn.addEventListener('click', e => {
      const id = e.target.dataset.id;
      records = records.filter(r => r.id !== id);
      save(); render();
    });
  });
}

form.addEventListener('submit', e => {
  e.preventDefault();
  const name = document.getElementById('studentName').value.trim();
  const email = document.getElementById('email').value.trim();
  const department = document.getElementById('department').value;
  const course = document.getElementById('course').value.trim();
  if(!name || !email || !department || !course) return alert('Please fill all fields.');
  const id = Date.now().toString(36);
  records.push({ id, name, email, department, course });
  save();
  form.reset();
  render();
});

searchInput.addEventListener('input', render);
filterDept.addEventListener('change', render);

clearBtn.addEventListener('click', () => {
  if(!confirm('Clear all records?')) return;
  records = [];
  save();
  render();
});

// Seed with sample data if empty
if(records.length === 0){
  records = [
    { id: 'r1', name: 'Amit Sharma', email: 'amit@example.com', department:'CSE', course:'Data Structures' },
    { id: 'r2', name: 'Priya Mehta', email: 'priya@example.com', department:'ECE', course:'Database Management Systems' },
    { id: 'r3', name: 'Rohit Jain', email: 'rohit@example.com', department:'IT', course:'Operating Systems' },
  ];
  save();
}

render();

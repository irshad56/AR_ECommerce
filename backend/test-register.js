const fetch = require('node-fetch');

(async () => {
  const res = await fetch('http://localhost:5000/api/users/register', {
    method: 'POST',
    headers: {'Content-Type':'application/json'},
    body: JSON.stringify({
      name:'LocationTest2',
      email:'loc2@example.com',
      phone:'7778889999',
      location:'Hyderabad',
      password:'locpass456'
    })
  });
  const data = await res.json();
  console.log('status', res.status, 'body', data);
})();
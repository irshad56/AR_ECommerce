// prefill token from query
const params = new URLSearchParams(window.location.search);
if (params.get('token')) document.getElementById('reset-token').value = params.get('token');


document.getElementById('signupForm').addEventListener('submit', async (e) => {
  e.preventDefault()
  const username = document.getElementById('username').value
  const email = document.getElementById('email').value
  const password = document.getElementById('password').value

  try {
    const res = await fetch('/api/auth/signup', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ username, email, password })

    })

    const data = await res.json()
    if (res.ok) {
      localStorage.setItem('token', data.token)
      window.location.href = '/dashboard.html'
    }
    else {
      alert(data.message || 'signup failed')
    }
  }
  catch (err) {
    console.error('ERROR : ', err.message)
    alert('something went wrong try again later')
  }
})
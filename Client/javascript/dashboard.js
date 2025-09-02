

const token = localStorage.getItem('token')
const API = 'http://localhost:3003'
if(!token){
  window.location.href = '/login.html'
}
async function  fetchJobs() {
  try{
    const res = await fetch(`http://localhost:3003/api/jobs`,{
      method : 'GET',
      headers : {
        "content-Type":'application/json',
        "Authorization": `Bearer ${token}`

      }
    })
   if (res.status === 401 || res.status === 403) {
       throw new Error("Auth failed: token invalid/expired")
      }
     if(!res.ok){
      const errData = await res.json();
      throw new Error(`Request failed: ${errData.message || res.statusText}`);
      }

    const data = await res.json()
    renderJobs(data)
  }
  catch(err){
    
    alert('token might expired ')
    localStorage.removeItem('token')
    window.location.href = '/login.html'
  }  
}
async function renderJobs(jobs){
  const jobTable = document.getElementById('jobs-table-body')
  jobTable.innerHTML = ''
  jobs.forEach(job =>{
    const tableRow = document.createElement('tr')
    tableRow.innerHTML = `
      <td>${job.company}</td>
      <td>${job.position}</td>
      <td>${job.status}</td>
      <td>
        <button onclick="deleteJob('${job._id}')">Delete</button>
      </td>
    `
    jobTable.appendChild(tableRow)
  })
}
async function deleteJob(id){
  try{
    const response = await fetch(`http://localhost:3003/api/jobs/${id}`,{
      method : 'DELETE',
      headers : {'Authorization':`Bearer ${token}`}
    })
    if(response.ok){
      fetchJobs();
    }
    else{
      throw new Error("Can't be deleted")

    }
  }
  catch(err){
    console.error("Deleting data is giving error : " , err.message)
  }
}

document.getElementById('add-job-form').addEventListener('submit', async(e)=>{
  e.preventDefault()
  console.log('Form submitted!')
  
  const company = document.getElementById('company').value.trim()
  const position = document.getElementById('position').value.trim()
  const status = document.getElementById('status').value
  
  console.log('Form data:', { company, position, status })

  try{
    const res = await fetch(`http://localhost:3003/api/jobs`,{
      method : 'POST',
      headers : {
        "Content-Type":'application/json',
        "Authorization":`Bearer ${token}`
      },
      body : JSON.stringify({company , position, status})
    })
    
    console.log('Response status:', res.status)
    
    if(!res.ok){
      const errorData = await res.json()
      console.error('Server error:', errorData)
      throw new Error(`Job can't be added: ${errorData.message || res.statusText}`)
    }
    
    const result = await res.json()
    console.log('Job added successfully:', result)
    
    // Clear form
    document.getElementById('company').value = ''
    document.getElementById('position').value = ''
    document.getElementById('status').value = 'Pending'

    // Refresh the jobs list
    await fetchJobs()
    
    // Show success message
    alert('Job added successfully!')
    
  }
  catch(err){
    console.error('Error in adding a job:', err.message)
    alert(`Your job didn't get added, try again later: ${err.message}`)
  }
})


fetchJobs();

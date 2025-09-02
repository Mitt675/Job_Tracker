const User = require('../model/user')
const Job = require('../model/jobmodel')

const getAlljobs = async (req,res)=>{
  try{
    const userId = req.user.id 
  const jobs = await Job.find({createdBy : userId})
  res.json(jobs)
  }
  catch(err){
    return res.status(401).json({success : false , message : err.message})
  }
}
const createJob = async (req,res)=>{
  try{
    const {company , position, status} = req.body
    console.log('Creating job with data:', { company, position, status })
    
    const userId = req.user.id 
    const newJob = await Job.create({company, position, status, createdBy: userId})
    
    console.log('Job created successfully:', newJob)
    res.status(201).json({success: true, newJob})
  }
  catch(err){
    console.error('Error creating job:', err)
    return res.status(400).json({success: false, message: err.message})
  }
}
const deleteJob = async (req,res)=>{
  try{
    const userId = req.user.id 
    const jobId = req.params.id 
    const deletedJob = await Job.findOneAndDelete({_id: jobId, createdBy: userId})
    if(!deletedJob){
      return res.status(404).json({success: false, message: 'Job not found'})
    }
    res.status(200).json({success: true, message: 'Job deleted successfully'})
  }
  catch(err){
    console.error('Error deleting job:', err)
    return res.status(500).json({success: false, message: err.message})
  }
}

module.exports = {getAlljobs , createJob , deleteJob}
const express = require('express')
const router = express.Router()
const { createJob, getAlljobs, deleteJob } = require('../controller/controller')
const auth = require('../middleware/verification')

console.log({ createJob })

router.post('/',auth,  createJob)
router.get('/',auth ,getAlljobs)
router.delete('/:id',auth, deleteJob)


module.exports = router



import express from 'express'
import { doctorList } from '../controllers/doctorController.js'

const doctorRouter = express.Router()

doctorRouter.get('/list', doctorList)

export default doctorRouter

/*router.get('/list', async (req, res) => {
  try {
    const doctors = await DoctorModel.find(); // Replace with your actual model
    res.json({ success: true, doctors });
  } catch (error) {
    res.json({ success: false, message: 'Failed to fetch doctors' });
  }
})*/
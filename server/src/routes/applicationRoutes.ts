import { Router } from 'express';
import { getApplications, getApplicationById, createApplication, updateApplication, deleteApplication, getStats } from '../controllers/applicationController';


const router = Router();

router.get('/applications', getApplications)
router.post('/applications', createApplication )
router.get('/applications/stats', getStats )
router.get('/applications/:id', getApplicationById )
router.put('/applications/:id', updateApplication )
router.delete('/applications/:id', deleteApplication )


export default router;
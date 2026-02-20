import express from 'express';
import { addEmp, getEmp, filterEmp, getEmpById, updateEmp, deleteEmp} from '../controllers/emp.controller.js';
import jwtAuthMiddelWare from '../middlewares/auth.middleware.js';


const router = express.Router();

router.post('/addEmp',jwtAuthMiddelWare,addEmp);
router.get('/getEmp',jwtAuthMiddelWare,getEmp);
router.get('/filter',jwtAuthMiddelWare,filterEmp);
router.get('/particularEmpByID',jwtAuthMiddelWare,getEmpById);
router.put('/update',jwtAuthMiddelWare,updateEmp);
router.delete('/delete',jwtAuthMiddelWare,deleteEmp);

export default router;

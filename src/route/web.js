import express from "express";
import userController from "../controllers/userController";
import technicianController from "../controllers/technicianController";
import serviceController from "../controllers/serviceController";
import branchController from "../controllers/branchController"
let router = express.Router();

let initWebRoutes = (app) => {
    router.post('/api/login', userController.handleLogin)
    router.get('/api/get-all-users', userController.handleGetAllUsers);
    router.post('/api/create-new-user', userController.handleCreateNewUser);
    router.put('/api/edit-user', userController.handleEditUser);
    router.delete('/api/delete-user', userController.handleDeleteUser);
    router.get('/api/allcode', userController.getAllCode);

    router.get('/api/top-technician-home', technicianController.getTopTechnicianHome);
    router.get('/api/get-all-technician', technicianController.getAllTechnician);
    router.post('/api/save-infor-technicians', technicianController.postInforTechnician);
    router.get('/api/get-detail-technician-by-id', technicianController.getDetailTechnicianById);

    router.get('/api/get-service', serviceController.getAllService);

    router.get('/api/get-branch', branchController.getAllBranch);

    return app.use("/", router);
}
module.exports = initWebRoutes;
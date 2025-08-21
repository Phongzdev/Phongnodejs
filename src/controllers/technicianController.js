import technicianService from "../services/technicianService";
let getTopTechnicianHome = async (req, res) => {
    let limit = req.query.limit;
    if (!limit) limit = 10;
    try {
        let response = await technicianService.getTopTechnicianHome(+limit);
        return res.status(200).json(response);
    } catch (e) {
        console.log(e);
        return res.status(200).json({
            errCode: -1,
            message: 'Error from server...'
        })
    }
}
let getAllTechnician = async (req, res) => {
    try {
        let doctors = await technicianService.getAllTechnician();
        return res.status(200).json(doctors)
    } catch (e) {
        console.log(e)
        return res.status(200).json({
            errCode: -1,
            errMessage: 'Error form server'
        })
    }
}
let postInforTechnician = async (req, res) => {
    try {
        let response = await technicianService.saveDetailInforTechnician(req.body);
        return res.status(200).json(response);
    } catch (e) {
        console.log(e)
        return res.status(200).json({
            errCode: -1,
            errMessage: 'Error form server'
        })
    }
}
let getDetailTechnicianById = async (req, res) => {
    try {
        let infor = await technicianService.getDetailTechnicianById(req.query.id);
        return res.status(200).json(
            infor
        )
    } catch (e) {
        console.log(e)
        return res.status(200).json({
            errCode: -1,
            errMessage: 'Error from server'
        })
    }
}
module.exports = {
    getTopTechnicianHome: getTopTechnicianHome,
    getAllTechnician: getAllTechnician,
    postInforTechnician: postInforTechnician,
    getDetailTechnicianById: getDetailTechnicianById,
}
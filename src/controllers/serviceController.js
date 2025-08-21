import specialtyService from '../services/specialtyService'
let getAllService = async (req, res) => {
    try {
        let infor = await specialtyService.getAllService();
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
    getAllService: getAllService,
}
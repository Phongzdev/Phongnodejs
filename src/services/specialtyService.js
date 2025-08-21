const db = require("../models")
let getAllService = () => {
    return new Promise(async (resolve, reject) => {
        try {
            let data = await db.Service.findAll({
            });
            if (data && data.length > 0) {
                data.map(item => {
                    item.image = new Buffer(item.image, 'base64').toString('binary');
                    return item;
                })
            }
            resolve({
                errCode: 0,
                errMessage: 'ok',
                data
            })
        } catch (e) {
            reject(e)
        }
    })
}
module.exports = {
    getAllService: getAllService,
}
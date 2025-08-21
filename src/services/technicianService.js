import { where } from "sequelize";
import db from "../models/index";
import _, { includes, reject, times } from "lodash";
// import emailService from '../services/emailService'
require('dotenv').config();
const MAX_NUMBER_SCHEDULE = process.env.MAX_NUMBER_SCHEDULE;
let getTopTechnicianHome = (limitInput) => {
    return new Promise(async (resolve, reject) => {
        try {
            let users = await db.User.findAll({
                limit: limitInput,
                where: { roleId: 'R2' },
                order: [['createdAt', 'DESC']],
                attributes: {
                    exclude: ['password']
                },
                include: [
                    { model: db.Allcode, as: 'positionData', attributes: ['valueEn', 'valueVi'] },
                    { model: db.Allcode, as: 'genderData', attributes: ['valueEn', 'valueVi'] }
                ],
                raw: true,
                nest: true
            })
            resolve({
                errCode: 0,
                data: users
            })
        } catch (e) {
            reject(e);
        }
    })
}
let getAllTechnician = () => {
    return new Promise(async (resolve, reject) => {
        try {
            let doctors = await db.User.findAll({
                where: { roleId: 'R2' },
                attributes: {
                    exclude: ['password', 'image']
                },
            })
            resolve({
                errCode: 0,
                data: doctors
            })
        } catch (e) {
            reject(e)
        }
    })
}
let checkRequiredFields = (inputData) => {
    let arrFields = ['technicianId', 'contentHTML', 'contentMarkdown',
        'action', 'selectedPrice', 'selectedPayment',
        'selectedProvince', 'nameBranch',
        'addressBranch', 'note', 'serviceId'
    ]
    let isValid = true;
    let element = '';
    for (let i = 0; i < arrFields.length; i++) {
        if (!inputData[arrFields[i]]) {
            isValid = false;
            element = arrFields[i]
            break;
        }
    }
    return {
        isValid: isValid,
        element: element,
    }
}
let saveDetailInforTechnician = (inputData) => {
    return new Promise(async (resolve, reject) => {
        try {
            let checkObj = checkRequiredFields(inputData);
            if (checkObj.isValid === false) {
                resolve({
                    errCode: 1,
                    errMessage: `Missing parameter: ${checkObj.element}`
                })
            } else {
                if (inputData.action === 'CREATE') {
                    await db.ServiceMarkdown.create({
                        contentHTML: inputData.contentHTML,
                        contentMarkdown: inputData.contentMarkdown,
                        description: inputData.description,
                        technicianId: inputData.technicianId,
                    })
                } else if (inputData.action === 'EDIT') {
                    let technicianMarkdown = await db.ServiceMarkdown.findOne({
                        where: { technicianId: inputData.technicianId },
                        raw: false
                    })
                    if (technicianMarkdown) {
                        technicianMarkdown.contentHTML = inputData.contentHTML;
                        technicianMarkdown.contentMarkdown = inputData.contentMarkdown;
                        technicianMarkdown.description = inputData.description;
                        await technicianMarkdown.save()
                    }
                }

                let technicianInfor = await db.Technician_Infor.findOne({
                    where: {
                        technicianId: inputData.technicianId,
                    },
                    raw: false
                })
                if (technicianInfor) {
                    //update
                    technicianInfor.technicianId = inputData.technicianId;
                    technicianInfor.priceId = inputData.selectedPrice;
                    technicianInfor.provinceId = inputData.selectedProvince;
                    technicianInfor.paymentId = inputData.selectedPayment;
                    technicianInfor.addressBranch = inputData.addressBranch;
                    technicianInfor.nameBranch = inputData.nameBranch;
                    technicianInfor.note = inputData.note;
                    technicianInfor.serviceId = inputData.serviceId;
                    technicianInfor.branchId = inputData.branchId;
                    await technicianInfor.save()
                } else {
                    //create
                    await db.Technician_Infor.create({
                        technicianId: inputData.technicianId,
                        priceId: inputData.selectedPrice,
                        provinceId: inputData.selectedProvince,
                        paymentId: inputData.selectedPayment,
                        addressBranch: inputData.addressBranch,
                        nameBranch: inputData.nameBranch,
                        note: inputData.note,
                        serviceId: inputData.serviceId,
                        branchId: inputData.branchId,

                    })
                }
                resolve({
                    errCode: 0,
                    errMessage: 'save infor doctor success'
                })
            }
        } catch (e) {
            reject(e);
        }
    })
}
let getDetailTechnicianById = (inputId) => {
    return new Promise(async (resolve, reject) => {
        try {
            if (!inputId) {
                resolve({
                    errCode: -1,
                    errMessage: 'Missing required parameter'
                })
            } else {
                let data = await db.User.findOne({
                    where: {
                        id: inputId
                    },
                    attributes: {
                        exclude: ['password']
                    },
                    include: [
                        { model: db.ServiceMarkdown, attributes: ['description', 'contentHTML', 'contentMarkdown'] },
                        { model: db.Allcode, as: 'positionData', attributes: ['valueEn', 'valueVi'] },
                        {
                            model: db.Technician_Infor,
                            attributes: {
                                exclude: ['id', 'technicianId']
                            },
                            include: [
                                { model: db.Allcode, as: 'priceTypeData', attributes: ['valueEn', 'valueVi'] },
                                { model: db.Allcode, as: 'provinceTypeData', attributes: ['valueEn', 'valueVi'] },
                                { model: db.Allcode, as: 'paymentTypeData', attributes: ['valueEn', 'valueVi'] },
                            ]

                        },
                    ],
                    raw: false,
                    nest: true
                })
                if (data && data.image) {
                    data.image = new Buffer(data.image, 'base64').toString('binary');
                }
                if (!data) data = {};
                resolve({
                    errCode: 0,
                    data: data
                })
            }
        } catch (e) {
            reject(e);
        }
    })
}
module.exports = {
    getTopTechnicianHome: getTopTechnicianHome,
    getAllTechnician: getAllTechnician,
    saveDetailInforTechnician: saveDetailInforTechnician,
    getDetailTechnicianById: getDetailTechnicianById,
}
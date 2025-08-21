'use strict';
const {
    Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class Technician_Branch_Service extends Model {
        /**
         * Helper method for defining associations.
         * This method is not a part of Sequelize lifecycle.
         * The `models/index` file will call this method automatically.
         */
        static associate(models) {
            // define association here
        }
    };
    Technician_Branch_Service.init({
        // id: DataTypes.STRING,
        technicianId: DataTypes.INTEGER,
        branchId: DataTypes.INTEGER,
        serviceId: DataTypes.INTEGER,
    }, {
        sequelize,
        modelName: 'Technician_Branch_Service',
    });
    return Technician_Branch_Service;
};
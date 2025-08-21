'use strict';
const {
    Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class ServiceMarkdown extends Model {
        /**
         * Helper method for defining associations.
         * This method is not a part of Sequelize lifecycle.
         * The `models/index` file will call this method automatically.
         */
        static associate(models) {
            // define association here
            ServiceMarkdown.belongsTo(models.User, { foreignKey: 'technicianId' })

        }
    };
    ServiceMarkdown.init({
        contentHTML: DataTypes.TEXT('long'),
        contentMarkdown: DataTypes.TEXT('long'),
        description: DataTypes.TEXT('long'),
        technicianId: DataTypes.INTEGER,
        serviceId: DataTypes.INTEGER,
        branchId: DataTypes.INTEGER,
    }, {
        sequelize,
        modelName: 'ServiceMarkdown',
    });
    return ServiceMarkdown;
};
import { Model, DataTypes } from 'sequelize';

export default (sequelize) => {
    class Contact extends Model {
        static associate(models) {
            Contact.belongsTo(models.User, { foreignKey: 'owner' });
        }
    }

    Contact.init(
        {
            id: {
                type: DataTypes.UUID,
                defaultValue: DataTypes.UUIDV4,
                primaryKey: true,
                allowNull: false
            },
            name: {
                type: DataTypes.STRING,
                allowNull: false
            },
            email: {
                type: DataTypes.STRING,
                allowNull: false
            },
            phone: {
                type: DataTypes.STRING,
                allowNull: false
            },
            favorite: {
                type: DataTypes.BOOLEAN,
                defaultValue: false
            },
            owner: {
                type: DataTypes.UUID,
                allowNull: false
            }
        },
        {
            sequelize,
            modelName: 'Contact',
            tableName: 'contacts',
            timestamps: false
        }
    );

    return Contact;
};
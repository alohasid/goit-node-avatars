import { Model, DataTypes } from 'sequelize';

export default (sequelize) => {
    class User extends Model {
        static associate(models) {
            User.hasMany(models.Contact, { foreignKey: 'owner' });
        }
    }

    User.init(
        {
            id: {
                type: DataTypes.UUID,
                defaultValue: DataTypes.UUIDV4,
                primaryKey: true,
                allowNull: false,
            },
            password: {
                type: DataTypes.STRING,
                allowNull: false,
            },
            email: {
                type: DataTypes.STRING,
                allowNull: false,
                unique: true,
            },
            subscription: {
                type: DataTypes.ENUM('starter', 'pro', 'business'),
                defaultValue: 'starter',
            },
            token: {
                type: DataTypes.STRING,
                defaultValue: null,
            },
            avatarURL: {
                type: DataTypes.STRING,
                defaultValue: null
            }
        },
        {
            sequelize,
            modelName: 'User',
            tableName: 'users',
            timestamps: false
        }
    );

    return User;
};
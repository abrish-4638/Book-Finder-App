import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";
import { User } from "./User.js";
import { Book } from "./Book.js";

export const Favorite = sequelize.define(
  "Favorite",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: 'UserId' // This maps the JS 'userId' to the DB 'UserId'
    },
    bookId: {
      type: DataTypes.INTEGER, // CHANGE TO STRING for Google Books IDs
      allowNull: false,
      field: 'BookId' // This maps the JS 'bookId' to the DB 'BookId'
    }
  },
  {
    tableName: "favorites",
    timestamps: false, // Set to false because your DESCRIBE shows no timestamp columns
  }
);
// ASSOCIATION LOGIC: This makes 'include: [Book]' work!
Favorite.belongsTo(Book, { foreignKey: 'bookId' });
Favorite.belongsTo(User, { foreignKey: 'userId' });
Book.hasMany(Favorite, { foreignKey: 'bookId' });
User.hasMany(Favorite, { foreignKey: 'userId' });
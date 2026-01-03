import { DataTypes } from "sequelize";
import {sequelize} from "../config/database.js";

// ... existing imports
export const Book = sequelize.define(
  "Book",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    author: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    genre: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    year: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    coverImage: {
      type: DataTypes.STRING,
      allowNull: true,
      field: 'coverImage' // <--- Ensure this matches your MySQL column name exactly
    },
  },
  {
    tableName: "books",
    timestamps: true, // This adds createdAt and updatedAt
    underscored: false, // Ensures it doesn't try to look for created_at
  }
);
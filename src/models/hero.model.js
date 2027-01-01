import mongoose from 'mongoose';
const { Schema } = mongoose;

// define hero schema
const heroSchema = new Schema({
  // name
  name: String,
  required: [true, 'Name is required.'],
  trim: true,
  maxlength: [100, 'Name cannot exceed 100 characters.']
})

// fix this
// create the hero schema

const Hero = sequelize.define(
  'Hero',
  {
    // id - unique identifier (UUID)
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    // name
    name: {
      type: DataTypes.STRING,
      unique: true,
      allowNull: false,
    },
    // alter ego
    alterEgo: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: true,
        len: [2, 100],
      },
    },
    // place of origin
    placeOfOrigin: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    // abilities
    abilities: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: true,
      },
    },
    // biography
    biography: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    // profile picture URL
    pictureUrl: {
      type: DataTypes.STRING,
      allowNull: true,
      validate: {
        isUrl: true, // adds validation to ensure string is a URL
      },
    },
  },
  {
    timestamps: true,
    indexes: [
      {
        fields: ['name', 'placeOfOrigin'],
      },
      {
        fields: ['alterEgo'],
      },
    ],
  }
);

export { Hero };

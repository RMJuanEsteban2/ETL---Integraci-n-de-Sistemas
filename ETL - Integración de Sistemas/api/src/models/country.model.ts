import mongoose, { Document, Schema } from 'mongoose';

export interface ICountry extends Document {
  name: string;
  code: string;
}

const countrySchema = new Schema<ICountry>(
  {
    name: { type: String, required: true, unique: true, trim: true },
    code: { type: String, required: true, unique: true, trim: true, uppercase: true },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

export const Country = mongoose.model<ICountry>('Country', countrySchema);

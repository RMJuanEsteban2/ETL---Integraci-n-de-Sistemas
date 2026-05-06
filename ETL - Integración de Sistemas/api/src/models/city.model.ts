import mongoose, { Document, Schema } from 'mongoose';

export interface ICity extends Document {
  name: string;
  countryId: mongoose.Types.ObjectId;
}

const citySchema = new Schema<ICity>(
  {
    name: { type: String, required: true, trim: true },
    countryId: { type: Schema.Types.ObjectId, ref: 'Country', required: true },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

export const City = mongoose.model<ICity>('City', citySchema);

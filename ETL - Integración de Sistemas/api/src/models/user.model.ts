import mongoose, { Document, Schema } from 'mongoose';

export interface IUser extends Document {
  cedula: string;
  apellidos: string;
  nombres: string;
  nota1: number;
  nota2: number;
  nota3: number;
  nota4: number;
  nota5: number;
  promedio: number;
  observaciones: string;
  fecha: string;
}

const userSchema = new Schema<IUser>(
  {
    cedula: { type: String, required: true, unique: true, trim: true },
    apellidos: { type: String, required: true, trim: true },
    nombres: { type: String, required: true, trim: true },
    nota1: { type: Number, required: true },
    nota2: { type: Number, required: true },
    nota3: { type: Number, required: true },
    nota4: { type: Number, required: true },
    nota5: { type: Number, required: true },
    promedio: { type: Number, required: true },
    observaciones: { type: String, default: 'Sin observaciones', trim: true },
    fecha: { type: String, required: true, trim: true },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

export const User = mongoose.model<IUser>('User', userSchema);

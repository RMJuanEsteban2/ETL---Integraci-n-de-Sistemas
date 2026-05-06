import { IUser, User } from '../models/user.model';

export class UsersService {
  async create(userData: Partial<IUser>): Promise<IUser> {
    const user = new User(userData);
    return user.save();
  }

  async findAll(): Promise<IUser[]> {
    return User.find().sort({ createdAt: -1 });
  }

  async findById(id: string): Promise<IUser | null> {
    return User.findById(id);
  }

  async update(id: string, userData: Partial<IUser>): Promise<IUser | null> {
    return User.findByIdAndUpdate(id, userData, {
      new: true,
      runValidators: true,
    });
  }

  async remove(id: string): Promise<IUser | null> {
    return User.findByIdAndDelete(id);
  }
}

export const usersService = new UsersService();

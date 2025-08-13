import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateUserDto } from './dtos';
import { User } from './schemas/user.schema';
@Injectable()
export class AppService {
  constructor(@InjectModel(User.name) private userModel: Model<User>) {}

  async users(): Promise<User[]> {
    return this.userModel.find().exec();
  }

  async userById(id: string): Promise<User | null> {
    return this.userModel.findById({ _id: id }).exec();
  }

  async createUser(user: CreateUserDto): Promise<User> {
    const createdUser = await this.userModel.create(user);
    return createdUser;
  }

  async updateUser(
    id: string,
    user: Partial<CreateUserDto>,
  ): Promise<User | null> {
    return this.userModel
      .findByIdAndUpdate({ _id: id }, user, { new: true })
      .exec();
  }

  async deleteUser(id: string): Promise<boolean> {
    return this.userModel
      .findByIdAndDelete({ _id: id })
      .exec()
      .then((result) => !!result);
  }
}

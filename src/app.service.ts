import { Injectable } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { CreateUserDto } from './dtos';
import { User } from './types';

let users: User[] = [];

@Injectable()
export class AppService {
  users(): User[] {
    return users;
  }

  userById(id: string): User | null {
    return users.find((user) => user.id === id) || null;
  }

  createUser(user: CreateUserDto): User {
    const newUser = {
      id: randomUUID(),
      name: user.name,
      gender: user.gender,
      email: user.email,
      birthDate: user.birthDate,
      birthPlace: user.birthPlace,
      nationality: user.nationality,
      CPF: user.CPF,
      createdAt: new Date(),
      updatedAt: new Date(),
      deletedAt: null,
    };

    users.push(newUser);
    return newUser;
  }

  updateUser(id: string, user: Partial<CreateUserDto>): User | null {
    const foundUser = users.find((u) => u.id === id);
    if (!foundUser) {
      return null;
    }
    const updatedUser = {
      ...foundUser,
      ...user,
      updatedAt: new Date(),
    };
    const index = users.findIndex((u) => u.id === id);
    users[index] = updatedUser;
    return updatedUser;
  }

  deleteUser(id: string): boolean {
    const foundUser = users.find((u) => u.id === id);
    if (!foundUser) {
      return false;
    }
    const initialLength = users.length;
    users = users.filter((user) => user.id !== id);
    return users.length < initialLength;
  }
}

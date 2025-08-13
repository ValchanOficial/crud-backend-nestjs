import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { AppService } from './app.service';
import { CreateUserDto } from './dtos';
import { type User } from './types';

@Controller({
  version: '1.0.0',
  path: 'users',
})
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getUsers(): User[] {
    return this.appService.users();
  }

  @Post()
  createUser(@Body() createUserDto: CreateUserDto): User {
    return this.appService.createUser(createUserDto);
  }

  @Get(':id')
  getUserById(@Param('id') id: string): User | null {
    return this.appService.userById(id);
  }

  @Patch(':id')
  updateUser(
    @Param('id') id: string,
    @Body() updateUser: Partial<CreateUserDto>,
  ): User | null {
    return this.appService.updateUser(id, updateUser);
  }

  @Delete(':id')
  deleteUser(@Param('id') id: string): boolean {
    return this.appService.deleteUser(id);
  }
}

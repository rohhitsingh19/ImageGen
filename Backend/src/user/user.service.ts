import { Injectable, BadRequestException, NotFoundException, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as bcrypt from 'bcrypt';
import * as jwt from 'jsonwebtoken';
import { User, UserDocument } from '../schemas/user.schema';
import { RegisterUserDto } from './dto/register-user.dto';
import { LoginUserDto } from './dto/login-user.dto';

@Injectable()
export class UserService {
  private readonly logger = new Logger(UserService.name);

  constructor(
    @InjectModel(User.name) private userModel: Model<UserDocument>,
    private configService: ConfigService,
  ) { }

  async registerUser(registerUserDto: RegisterUserDto) {
    try {
      const { name, email, password } = registerUserDto;

      if (!name || !email || !password) {
        return { success: false, message: "Please fill all fields" };
      }

      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);

      const userData = {
        name,
        email,
        password: hashedPassword,
        creditBalance: 5,
      };

      const newUser = new this.userModel(userData);
      const user = await newUser.save();

      const token = jwt.sign({ id: user._id }, this.configService.get<string>('jwt.secret') as string);
      return { success: true, token, user: { name: user.name } };
    } catch (error) {
      this.logger.error(`Error during registration: ${error.message}`, error.stack);
      return { success: false, message: error.message };
    }
  }

  async loginUser(loginUserDto: LoginUserDto) {
    try {
      const { email, password } = loginUserDto;

      if (!email || !password) {
        return { success: false, message: "Please fill all fields" };
      }

      const user = await this.userModel.findOne({ email });

      if (!user) {
        return { success: false, message: "User not found" };
      }

      const isMatch = await bcrypt.compare(password, user.password);

      if (isMatch) {
        const token = jwt.sign({ id: user._id }, this.configService.get<string>('jwt.secret') as string);
        return { success: true, token, user: { name: user.name } };
      } else {
        return { success: false, message: "Invalid credentials" };
      }
    } catch (error) {
      this.logger.error(`Error during login: ${error.message}`, error.stack);
      return { success: false, message: error.message };
    }
  }

  async userCredit(userId: string) {
    try {
      if (!userId) {
        return { success: false, message: "User ID is required" };
      }

      const user = await this.userModel.findById(userId);

      if (!user) {
        return { success: false, message: "User not found" };
      }

      return {
        success: true,
        credit: user.creditBalance || 0,
        user: { name: user.name }
      };
    } catch (error) {
      this.logger.error(`Error fetching user credits: ${error.message}`, error.stack);
      return { success: false, message: error.message };
    }
  }
}

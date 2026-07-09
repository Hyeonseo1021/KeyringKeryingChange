import {
  ConflictException,
  Injectable,
  InternalServerErrorException,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectModel } from '@nestjs/mongoose';
import * as bcrypt from 'bcrypt';
import { randomUUID } from 'node:crypto';
import { Model, mongo } from 'mongoose';
import { ImageMetadata } from '../../common/schemas/image-metadata.schema';
import { User, UserDocument, UserRole } from '../../users/schemas/user.schema';
import { LoginDto } from './dto/login.dto';
import { SignupDto } from './dto/signup.dto';
import { JwtPayload } from './interfaces/jwt-payload.interface';

const PASSWORD_SALT_ROUNDS = 12;
const NFC_CODE_GENERATION_ATTEMPTS = 5;

export interface SignupResult {
  id: string;
  name: string;
  email: string;
  phone?: string;
  profileImage?: ImageMetadata;
  nfcCode: string;
  role: UserRole;
  createdAt: Date;
  updatedAt: Date;
}

export interface LoginResult {
  accessToken: string;
  user: {
    _id: string;
    name: string;
    email: string;
    nfcCode: string;
    role: UserRole;
  };
}

@Injectable()
export class AuthService {
  constructor(
    @InjectModel(User.name)
    private readonly userModel: Model<UserDocument>,
    private readonly jwtService: JwtService,
  ) {}

  async signup(signupDto: SignupDto): Promise<SignupResult> {
    const emailExists = await this.userModel.exists({ email: signupDto.email });

    if (emailExists) {
      throw new ConflictException('Email is already registered.');
    }

    const password = await bcrypt.hash(
      signupDto.password,
      PASSWORD_SALT_ROUNDS,
    );

    for (
      let attempt = 0;
      attempt < NFC_CODE_GENERATION_ATTEMPTS;
      attempt += 1
    ) {
      const nfcCode = await this.generateUniqueNfcCode();

      try {
        const user = await this.userModel.create({
          ...signupDto,
          password,
          nfcCode,
        });

        return this.toSignupResult(user);
      } catch (error: unknown) {
        if (this.isDuplicateKeyError(error, 'email')) {
          throw new ConflictException('Email is already registered.');
        }

        if (this.isDuplicateKeyError(error, 'nfcCode')) {
          continue;
        }

        throw new InternalServerErrorException('Unable to create user.');
      }
    }

    throw new InternalServerErrorException(
      'Unable to generate a unique NFC code.',
    );
  }

  async login(loginDto: LoginDto): Promise<LoginResult> {
    const user = await this.userModel
      .findOne({ email: loginDto.email })
      .select('+password')
      .exec();

    if (!user) {
      throw new UnauthorizedException('Invalid email or password.');
    }

    const passwordMatches = await bcrypt.compare(
      loginDto.password,
      user.password,
    );

    if (!passwordMatches) {
      throw new UnauthorizedException('Invalid email or password.');
    }

    const payload: JwtPayload = {
      userId: user.id,
      email: user.email,
      role: user.role,
    };
    const accessToken = await this.jwtService.signAsync(payload);

    return {
      accessToken,
      user: {
        _id: user.id,
        name: user.name,
        email: user.email,
        nfcCode: user.nfcCode,
        role: user.role,
      },
    };
  }

  private async generateUniqueNfcCode(): Promise<string> {
    let nfcCode: string;
    let codeExists: boolean;

    do {
      nfcCode = randomUUID();
      codeExists = Boolean(await this.userModel.exists({ nfcCode }));
    } while (codeExists);

    return nfcCode;
  }

  private isDuplicateKeyError(
    error: unknown,
    field: 'email' | 'nfcCode',
  ): boolean {
    return (
      error instanceof mongo.MongoServerError &&
      error.code === 11000 &&
      field in (error.keyPattern ?? {})
    );
  }

  private toSignupResult(user: UserDocument): SignupResult {
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      profileImage: user.profileImage,
      nfcCode: user.nfcCode,
      role: user.role,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  }
}

import { forwardRef, Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { UsersModule } from 'src/users/users.module';

@Module({
  imports: [
     forwardRef(() => UsersModule),
    JwtModule.register({
      secret: 'SECRET_KEY', // your JWT secret
      // signOptions: { expiresIn: '1h' },
    }),
  ],
  exports: [JwtModule], // only export JwtModule
  controllers: [AuthController],
  providers: [AuthService]
})
export class AuthModule {}

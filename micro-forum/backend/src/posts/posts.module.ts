import { Module } from '@nestjs/common';
import { PostsService } from './posts.service';
import { PostsController } from './posts.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { Post } from './post.model';
import { JwtModule } from '@nestjs/jwt';
import { AuthModule } from 'src/auth/auth.module';

@Module({
  imports: [
    SequelizeModule.forFeature([Post]),
    JwtModule.register({
      secret: 'SECRET_KEY',   // ✅ set a secret key
      // signOptions: { expiresIn: '1h' }, // optional
    }),
    AuthModule
  ],
  providers: [PostsService],
  controllers: [PostsController],
})
export class PostsModule {}

import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { UpvotesService } from './upvotes.service';
import { UpvotesController } from './upvotes.controller';
import { Upvote } from './upvote.model';
import { Post } from '../posts/post.model';
import { AuthModule } from '../auth/auth.module'; // import JwtModule

@Module({
  imports: [
    SequelizeModule.forFeature([Upvote, Post]),
    AuthModule, // ✅ gives JwtService
  ],
  providers: [UpvotesService], // ❌ remove JwtAuthGuard from here
  controllers: [UpvotesController],
})
export class UpvotesModule {}

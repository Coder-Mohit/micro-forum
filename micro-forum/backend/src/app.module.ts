import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { SequelizeModule } from '@nestjs/sequelize';
import { UsersModule } from './users/users.module';
import { PostsModule } from './posts/posts.module';
import { User } from './users/user.model';
import { Post } from './posts/post.model';
import { AuthModule } from './auth/auth.module';
import { UpvotesModule } from './upvotes/upvotes.module';
import { Upvote } from './upvotes/upvote.model';
import { CommentsModule } from './comments/comments.module';
import { Comment } from './comments/comment.model';

@Module({
  imports: [
     SequelizeModule.forRoot({
      dialect: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'user',
      password: 'root',
      database: 'micro_forum',
      models: [User, Post, Upvote,Comment],
      autoLoadModels: true, 
      synchronize: true,
    }),
     UsersModule,
     PostsModule,
     AuthModule,
     UpvotesModule,
     CommentsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

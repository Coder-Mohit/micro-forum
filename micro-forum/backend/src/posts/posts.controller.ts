import { Body, Controller, Get, Post, Param, UseGuards, Req, Put } from '@nestjs/common';
import { PostsService } from './posts.service';
import { CreatePostDto } from './dto/create-post.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

class EditPostDto {
  title: string;
  content: string;
}

@Controller('posts')
export class PostsController {
  constructor(private readonly postsService: PostsService) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  async createPost(@Body() createPostDto: CreatePostDto, @Req() req) {
    const userId = req.user.userId;
    return this.postsService.createPost(userId, createPostDto.title, createPostDto.content);
  }

  @Get()
  async getAllPosts() {
    return this.postsService.getAllPosts();
  }

  @UseGuards(JwtAuthGuard)
  @Put(':postId')
  async editPost(@Param('postId') postId: number, @Body() body: EditPostDto, @Req() req) {
    const userId = req.user.userId;
    return this.postsService.editPost(userId, postId, body.title, body.content);
  }
}

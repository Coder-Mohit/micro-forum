import { Controller, Post, Get, Param, Body, UseGuards, Req } from '@nestjs/common';
import { CommentsService } from './comments.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

class AddCommentDto {
  content: string;
}

@Controller('comments')
export class CommentsController {
  constructor(private readonly commentsService: CommentsService) {}

  @UseGuards(JwtAuthGuard)
  @Post(':postId')
  async addComment(@Param('postId') postId: number, @Body() body: AddCommentDto, @Req() req) {
    const userId = req.user.userId;
    return this.commentsService.addComment(userId, postId, body.content);
  }

  @Get(':postId')
  async getComments(@Param('postId') postId: number) {
    return this.commentsService.getCommentsByPost(postId);
  }
}

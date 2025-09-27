import { Controller, Post, Param, UseGuards, Req } from '@nestjs/common';
import { UpvotesService } from './upvotes.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('upvotes')
export class UpvotesController {
  constructor(private readonly upvotesService: UpvotesService) {}

  @UseGuards(JwtAuthGuard)
  @Post(':postId')
  async upvotePost(@Param('postId') postId: number, @Req() req) {
    const userId = req.user.userId;
    return this.upvotesService.addUpvote(userId, postId);
  }
}

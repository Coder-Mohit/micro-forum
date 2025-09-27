import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Upvote } from './upvote.model';
import { Post } from '../posts/post.model';

@Injectable()
export class UpvotesService {
  constructor(
    @InjectModel(Upvote) private upvoteModel: typeof Upvote,
    @InjectModel(Post) private postModel: typeof Post,
  ) {}

  async addUpvote(userId: number, postId: number) {
    const existing = await this.upvoteModel.findOne({ where: { user_id: userId, post_id: postId } });
    if (existing) throw new BadRequestException('Already upvoted');

    await this.upvoteModel.create({ user_id: userId, post_id: postId });

    const post = await this.postModel.findByPk(postId);
    if (!post) throw new BadRequestException('Post not found');

    post.upvotes_count += 1;
    await post.save();

    return { message: 'Upvoted successfully', upvotes_count: post.upvotes_count };
  }
}

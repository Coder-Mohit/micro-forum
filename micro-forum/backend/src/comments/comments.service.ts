import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Comment } from './comment.model';
import { Post } from '../posts/post.model';

@Injectable()
export class CommentsService {
  constructor(
    @InjectModel(Comment) private commentModel: typeof Comment,
    @InjectModel(Post) private postModel: typeof Post,
  ) {}

  async addComment(userId: number, postId: number, content: string) {
    const post = await this.postModel.findByPk(postId);
    if (!post) throw new NotFoundException('Post not found');

    return this.commentModel.create({ user_id: userId, post_id: postId, content });
  }

  async getCommentsByPost(postId: number) {
    return this.commentModel.findAll({ where: { post_id: postId }, include: ['user'] });
  }
}

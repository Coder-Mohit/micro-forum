import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Post } from './post.model';

@Injectable()
export class PostsService {
  constructor(@InjectModel(Post) private postModel: typeof Post) {}

  async createPost(userId: number, title: string, content: string) {
    return this.postModel.create({ user_id: userId, title, content });
  }

  async getAllPosts() {
    return this.postModel.findAll({ order: [['upvotes_count', 'DESC']] });
  }

  async editPost(userId: number, postId: number, title: string, content: string) {
    const post = await this.postModel.findByPk(postId);
    if (!post) throw new NotFoundException('Post not found');
    if (post.user_id !== userId) throw new ForbiddenException('You can only edit your posts');

    post.dataValues.title = title;
    post.dataValues.content = content;
    await post.save();
    return post;
  }
}

import { Column, Model, Table, ForeignKey, BelongsTo } from 'sequelize-typescript';
import { User } from '../users/user.model';
import { Post } from '../posts/post.model';

@Table
export class Comment extends Model {
  @Column
  content: string;

  @ForeignKey(() => User)
  @Column
  user_id: number;

  @ForeignKey(() => Post)
  @Column
  post_id: number;

  @BelongsTo(() => User)
  user: User;

  @BelongsTo(() => Post)
  post: Post;
}

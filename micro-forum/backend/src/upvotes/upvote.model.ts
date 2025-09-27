import { Column, Model, Table, ForeignKey } from 'sequelize-typescript';
import { User } from '../users/user.model';
import { Post } from '../posts/post.model';

@Table
export class Upvote extends Model {
  @ForeignKey(() => User)
  @Column
  user_id: number;

  @ForeignKey(() => Post)
  @Column
  post_id: number;
}

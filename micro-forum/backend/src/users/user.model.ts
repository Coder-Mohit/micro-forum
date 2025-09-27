import { Column, Model, Table, HasMany } from 'sequelize-typescript';
import { Post } from '../posts/post.model';

@Table
export class User extends Model {
  @Column({ unique: true })
  username: string;

  @Column({ unique: true })
  email: string;

  @Column
  password: string;

  @HasMany(() => Post)
  posts: Post[];
}

import { Column, Model, Table, ForeignKey, BelongsTo } from 'sequelize-typescript';
import { User } from '../users/user.model';

@Table
export class Post extends Model {
  @Column
  title: string;

  @Column
  content: string;

  @Column({ defaultValue: 0 })
  upvotes_count: number;

  @ForeignKey(() => User)
  @Column
  user_id: number;

  @BelongsTo(() => User)
  user: User;
}

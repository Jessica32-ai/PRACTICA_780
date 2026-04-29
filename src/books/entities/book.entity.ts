import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('books')
export class Book {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'varchar', length: 150 })
  title!: string;

  @Column({ type: 'varchar', length: 100 })
  author!: string;

  @Column({ type: 'varchar', length: 50 })
  genre!: string;

  @Column({ type: 'int' })
  pages!: number;

  @Column({ type: 'int' })
  rating!: number;

  @Column({ type: 'varchar', length: 30, default: 'read' })
  status!: string;

  @Column({ type: 'date', nullable: true })
  startedAt!: Date;

  @Column({ type: 'date', nullable: true })
  finishedAt!: Date;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}
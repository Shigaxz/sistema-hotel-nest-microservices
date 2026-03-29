import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  email: string;
    
  @Column({ select: false })
  password: string;
  // Rol: 'customer' o 'admin'
  @Column({ default: 'customer' })
  role: string;

  @CreateDateColumn()
  createdAt: Date;
}
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('payments')
export class Payment {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  bookingId: string;

  @Column('decimal', { precision: 10, scale: 2 })
  amount: number;

  //Estado: 'succeeded' | 'failed'
  @Column()
  status: string; 

  // ID de Stripe/PayPal
  @Column({ nullable: true })
  transactionId: string; 

  @CreateDateColumn()
  createdAt: Date;
}
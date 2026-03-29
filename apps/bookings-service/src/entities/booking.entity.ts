import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';
// Booking = Reserva
@Entity('bookings')
export class Booking {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  userId: string;

  @Column()
  roomId: string;

  @Column({ type: 'date' })
  startDate: Date;

  @Column({ type: 'date' })
  endDate: Date;

  //Tipo: 'pending' | 'confirmed' | 'cancelled'
  @Column({ default: 'pending' }) 
  status: string;

  @CreateDateColumn()
  createdAt: Date;
}
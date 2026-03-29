import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('rooms')
export class Room {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  roomNumber: string;

  //Tipo: 'Single', 'Double', 'Suite'
  @Column()
  type: string; 

  @Column('decimal', { precision: 10, scale: 2 })
  pricePerNight: number;

  @Column({ default: true })
  isAvailable: boolean;
}
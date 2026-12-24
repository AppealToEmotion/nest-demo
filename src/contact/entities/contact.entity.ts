import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";



@Entity('contact')
export class Contact {

   @PrimaryGeneratedColumn()
   id:number;


   @Column({nullable:true})
   name?:string;


   @Column({nullable:true})
   relationRole?:string;

   @Column({nullable:true})
   phone?:string;

   @Column({nullable:true})
   email?:string;

   
   @Column({nullable:true})
   remark?:string;

   @CreateDateColumn()
   createdAt:Date;

   @UpdateDateColumn()
   updatedAt:Date;
}

import { Injectable } from '@nestjs/common';
import { CreateContactDto } from './dto/create-contact.dto.js';
import { UpdateContactDto } from './dto/update-contact.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Contact } from './entities/contact.entity.js';
import { Repository } from 'typeorm';
import { QueryContactDto } from './dto/query-contact.dto.js';

@Injectable()
export class ContactService {
  constructor(
    @InjectRepository(Contact)
    private readonly contactRepository:Repository<Contact>
  ){}


  async create(createContactDto: CreateContactDto) {
    const contact=await this.contactRepository.save(
      this.contactRepository.create(createContactDto)
    );
    return contact;
  }

   async findAll({page,size}:QueryContactDto) {
   const [list,total]=await this.contactRepository.findAndCount(
    {skip:(page-1)*size,
    take:size,
    order:{id:'ASC'}}
   )

    return {list,total,page,size};
  }

  findOne(id: number) {
   return this.contactRepository.findOneBy({id});
  }

 async update(id: number, updateContactDto: UpdateContactDto) {
    const {affected}= await this.contactRepository.update(id,updateContactDto);

    return affected?this.findOne(id):null;
  }

  async remove(id: number) {
    const {affected}  =await this.contactRepository.delete(id);
    return affected ? {id}:null;
  }
}

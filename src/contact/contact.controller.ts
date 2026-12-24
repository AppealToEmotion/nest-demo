import { Controller, Get, Post, Body, Param, Delete, Query } from '@nestjs/common';
import { ContactService } from './contact.service.js';
import { createContactSchema, type CreateContactDto } from './dto/create-contact.dto.js';
import { updateContactSchema, type UpdateContactDto } from './dto/update-contact.dto.js';
import * as queryContactDto from './dto/query-contact.dto.js';
import { contactIdSchema, queryContactSchema } from './dto/query-contact.dto.js';

@Controller('contact')
export class ContactController {
  constructor(private readonly contactService: ContactService) {}

  @Post()
  create(@Body({schema:createContactSchema}) createContactDto: CreateContactDto) {
    return this.contactService.create(createContactDto);
  }

  @Get()
  findAll(@Query({schema:queryContactSchema}) query:queryContactDto.QueryContactDto)  {
    return this.contactService.findAll(query);
  }

  @Get(':id')
  findOne(@Param('id',{schema:contactIdSchema}) id: string) {
    return this.contactService.findOne(+id);
  }

  @Post(':id')
  update(
    @Param('id',{schema:contactIdSchema}) id: number,
    @Body({schema:updateContactSchema}) updateContactDto: UpdateContactDto,
  ) {
    return this.contactService.update(id, updateContactDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.contactService.remove(+id);
  }
}

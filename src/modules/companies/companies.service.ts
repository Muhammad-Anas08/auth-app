import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Company } from '../../schemas/companies.schema';

export interface CompanyWithEmployee {
  _id: Types.ObjectId;
  name: string;
  email: string;
  role: string;
}

@Injectable()
export class CompaniesService {
  constructor(
    @InjectModel(Company.name) private companyModel: Model<Company>,
  ) {}

  async getEmployeeByUserId(userId: string): Promise<CompanyWithEmployee> {
    const objectId = new Types.ObjectId(userId);
    const company = await this.companyModel.findOne({ user_id: objectId }).lean();
    
    if (!company) {
      throw new NotFoundException(`No company found with user_id: ${userId}`);
    }

    return {
      _id: company._id,
      name: company.name,   
      email: company.email,  
      role: company.role     
    };
  }
}

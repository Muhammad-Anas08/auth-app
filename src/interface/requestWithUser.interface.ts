import { Request } from 'express';
import { UsersDocument } from '../schemas/users.schema';

interface RequestWithUser extends Request {
  user: UsersDocument;
}

export default RequestWithUser;
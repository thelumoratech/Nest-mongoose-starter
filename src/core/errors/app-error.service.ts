import {
  Injectable,
  NotFoundException,
  BadRequestException,
  UnauthorizedException,
  ForbiddenException,
  InternalServerErrorException,
} from '@nestjs/common';

@Injectable()
export class AppErrorService {
  notFound(resource: string): never {
    throw new NotFoundException(`${resource} not found`);
  }

  badRequest(message: string): never {
    throw new BadRequestException(message);
  }

  unauthorized(message = 'Unauthorized'): never {
    throw new UnauthorizedException(message);
  }

  forbidden(message = 'Forbidden'): never {
    throw new ForbiddenException(message);
  }

  internal(message = 'Internal server error'): never {
    throw new InternalServerErrorException(message);
  }
}

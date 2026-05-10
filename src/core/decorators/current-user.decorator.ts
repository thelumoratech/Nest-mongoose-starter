import { createParamDecorator, ExecutionContext } from '@nestjs/common';

export const CurrentUser = createParamDecorator(
  (data: string | undefined, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    const user = request.user;

    return data ? user?.[data] : user;
  },
);

// example useage

// import { Controller, Get } from '@nestjs/common';
// import { CurrentUser } from '../../core/decorators';

// Example one -  To get just a specific property (like the ID):

// @Controller('profile')
// export class ProfileController {

//   @Get('my-id')
//   getMyId(@CurrentUser('id') userId: string) {
//     // `userId` is effectively `req.user.id`
//     return { id: userId };
//   }

//   @Get('my-email')
//   getMyEmail(@CurrentUser('email') email: string) {
//     // `email` is effectively `req.user.email`
//     return { email };
//   }
// }

// Example Two -  To get just a specific property (like the ID):

// import { Controller, Get } from '@nestjs/common';
// import { CurrentUser } from '../../core/decorators';
// // Assuming you have some User type or interface
// // import { User } from '../users/entities/user.entity';

// @Controller('profile')
// export class ProfileController {

//   @Get()
//   getProfile(@CurrentUser() user: any /* or User */) {
//     // `user` is the entire req.user object!
//     return user;
//   }
// }

import { Module } from '@nestjs/common';
import { WinstonModule } from 'nest-winston';
import * as winston from 'winston';
import DailyRotateFile = require('winston-daily-rotate-file');
import { MailTransport } from './winston-mail-transport';

@Module({
  imports: [
    WinstonModule.forRoot({
      transports: [
        // Standard Console logger
        new winston.transports.Console({
          format: winston.format.combine(
            winston.format.timestamp(),
            winston.format.colorize(),
            winston.format.printf(
              ({ timestamp, level, message, context, trace }) => {
                // Ensure message doesn't contain raw '500_ERROR_DATA:' in console output
                let displayMessage = message;
                if (
                  typeof message === 'string' &&
                  message.startsWith('500_ERROR_DATA:')
                ) {
                  displayMessage = 'Internal Server Error (500)';
                }
                return `[Nest] - ${timestamp}  ${level} [${context || 'Application'}] ${displayMessage}${trace ? `\n${trace}` : ''}`;
              },
            ),
          ),
        }),
        // Daily rotating file logger
        new DailyRotateFile({
          filename: 'logs/application-%DATE%.log',
          datePattern: 'YYYY-MM-DD',
          zippedArchive: true,
          maxSize: '20m',
          maxFiles: '14d',
          format: winston.format.combine(
            winston.format.timestamp(),
            winston.format.json(),
          ),
        }),
        // Custom mail transport triggered on 'error'
        new MailTransport({
          level: 'error',
          to: 'isaiahdaniel208@gmail.com',
        }),
      ],
    }),
  ],
  exports: [WinstonModule],
})
export class LoggerModule {}

import { Injectable } from '@nestjs/common';
import * as AWS from 'aws-sdk';
import { v4 as uuidv4 } from 'uuid';
import sharp from 'sharp';
import { AppErrorService } from '../../errors/app-error.service';

@Injectable()
export class FileUploadService {
  private s3: AWS.S3;
  private bucketName: string;

  constructor(private readonly appErrorService: AppErrorService) {
    this.s3 = new AWS.S3({
      region: process.env.AWS_REGION || 'us-east-1',
      // Access keys can be provided here or via environment variables AWS_ACCESS_KEY_ID & AWS_SECRET_ACCESS_KEY
    });
    this.bucketName = process.env.AWS_S3_BUCKET || '';
  }

  async uploadFile(
    file?: Express.Multer.File,
    folder: string = 'uploads',
    optional: boolean = false,
  ): Promise<string | null> {
    if (!file) {
      if (optional) return null;
      return this.appErrorService.badRequest('No file uploaded');
    }

    const isImage = file.mimetype.startsWith('image/');
    const extension = isImage
      ? 'jpeg'
      : this.getExtensionFromMimeType(file.mimetype) ||
        file.originalname.split('.').pop();

    const fileKey = `${folder}/${uuidv4()}.${extension}`;

    if (!this.bucketName) {
      this.appErrorService.internal('S3 bucket is not configured');
    }

    try {
      // Optional optimization for images using sharp
      const bufferToUpload = isImage
        ? await sharp(file.buffer)
            .rotate()
            .resize({ width: 1280, withoutEnlargement: true })
            .toFormat('jpeg', { quality: 80, progressive: true })
            .toBuffer()
        : file.buffer;

      const contentType = isImage ? 'image/jpeg' : file.mimetype;

      const s3Params: AWS.S3.PutObjectRequest = {
        Bucket: this.bucketName,
        Key: fileKey,
        Body: bufferToUpload,
        ContentType: contentType,
        // ACL: 'public-read', // Uncomment if files should be publicly readable by default
      };

      const uploadResult = await this.s3.upload(s3Params).promise();
      return uploadResult.Location;
    } catch (error) {
      console.error('Error uploading file to S3:', error);
      this.appErrorService.internal('Error uploading file');
    }
  }

  async uploadMultipleFilesFromFields(
    files: { [fieldname: string]: Express.Multer.File[] } | undefined,
    folder: string,
    fieldName: string,
    optional: boolean = false,
  ): Promise<string[] | undefined> {
    if (!files || typeof files !== 'object' || Array.isArray(files)) {
      if (optional) return undefined;
      this.appErrorService.badRequest(
        `Invalid file format for field "${fieldName}"`,
      );
    }

    const fileList = files[fieldName];

    if (!fileList || !Array.isArray(fileList) || fileList.length === 0) {
      if (optional) return undefined;
      this.appErrorService.badRequest(
        `No files uploaded for field "${fieldName}"`,
      );
    }

    const uploadedUrls: string[] = [];

    try {
      for (const file of fileList) {
        const url = await this.uploadFile(file, folder, false);
        if (url) uploadedUrls.push(url);
      }

      return uploadedUrls;
    } catch (error) {
      console.error('Error uploading multiple files to S3:', error);
      this.appErrorService.internal('Error uploading multiple files');
    }
  }

  async uploadFileFromFields(
    files: { [fieldname: string]: Express.Multer.File[] } | undefined,
    folder: string,
    fieldName: string,
    optional: boolean = false,
  ): Promise<string | undefined> {
    if (!files || typeof files !== 'object' || Array.isArray(files)) {
      if (optional) return undefined;
      this.appErrorService.badRequest(
        `Invalid file format for field "${fieldName}"`,
      );
    }

    const file = files[fieldName]?.[0];

    if (!file) {
      if (optional) return undefined;
      this.appErrorService.badRequest(
        `No file uploaded for field "${fieldName}"`,
      );
    }

    try {
      const url = await this.uploadFile(file, folder, false);
      return url || undefined;
    } catch (error) {
      console.error('Error uploading file from fields to S3:', error);
      this.appErrorService.internal('Error uploading file');
    }
  }

  getMimeTypeFromBase64(base64String: string): string {
    const result = base64String.match(/^data:(.+);base64,/);
    return result ? result[1] : '';
  }

  getExtensionFromMimeType(mimeType: string): string {
    switch (mimeType) {
      case 'audio/mpeg':
        return 'mp3';
      case 'audio/wav':
        return 'wav';
      case 'audio/ogg':
        return 'ogg';
      case 'audio/flac':
        return 'flac';
      case 'audio/aac':
        return 'aac';
      case 'application/pdf':
        return 'pdf';
      default:
        return '';
    }
  }
}

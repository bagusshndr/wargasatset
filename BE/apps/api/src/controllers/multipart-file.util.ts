import { BadRequestException } from '@nestjs/common';
import { MultipartFile } from '@fastify/multipart';
import { FastifyRequest } from 'fastify';
import { Readable } from 'stream';

export type MultipartRequest = FastifyRequest & {
  file: () => Promise<MultipartFile | undefined>;
};

export async function readMultipartFile(request: MultipartRequest): Promise<Express.Multer.File> {
  const multipartFile = await request.file();
  if (!multipartFile) {
    throw new BadRequestException('File is required');
  }

  const buffer = await multipartFile.toBuffer();
  return {
    buffer,
    size: buffer.length,
    originalname: multipartFile.filename,
    mimetype: multipartFile.mimetype,
    fieldname: multipartFile.fieldname,
    encoding: multipartFile.encoding,
    filename: multipartFile.filename,
    destination: '',
    path: '',
    stream: Readable.from(buffer)
  } as Express.Multer.File;
}


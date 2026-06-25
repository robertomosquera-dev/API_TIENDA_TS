import { BUCKET_NAME, minioClient, MINIO_URL } from "../../config/minio.config.js";
import { v4 as uuid } from "uuid";


export class StorageService {

  async uploadFiles(files: Express.Multer.File[]): Promise<string[]> {
    const uploads = files.map((file) => this.uploadFile(file));
    return Promise.all(uploads);
  }

  async uploadFile(file: Express.Multer.File): Promise<string> {
    const extension = file.originalname.split(".").pop();
    const objectName = `${uuid()}.${extension}`;

    await minioClient.putObject(
      BUCKET_NAME,
      objectName,
      file.buffer,
      file.size,
      { "Content-Type": file.mimetype }
    );

    return `${MINIO_URL}/${BUCKET_NAME}/${objectName}`;
  }

  getUrl(objectName: string): string {
    return `${MINIO_URL}/${BUCKET_NAME}/${objectName}`;
  }

  async deleteImg(objectName: string): Promise<void> {
    await minioClient.removeObject(BUCKET_NAME, objectName);
  }

  async delteImgs(objects: string[]): Promise<void> {
    await minioClient.removeObjects(BUCKET_NAME, objects);
  }
}

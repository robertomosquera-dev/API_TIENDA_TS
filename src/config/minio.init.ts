import {BUCKET_NAME,minioClient} from './minio.config.js';
import {log} from './logger.config.js';

export async function initializeBucket() {
  log.info(`Verificando bucket con el nombre ${BUCKET_NAME}`);
  const exists = await minioClient.bucketExists(BUCKET_NAME);
  if(!exists){
    log.info(`No se encontro el bucket ${BUCKET_NAME}`);
    log.info(`Creando uno nuevo....`);
    await minioClient.makeBucket(BUCKET_NAME);
  }
  log.info(`Exite un bucket con el nombre: ${BUCKET_NAME}`);
}
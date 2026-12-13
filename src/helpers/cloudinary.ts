import { v2 as cloudinary } from 'cloudinary';
import fs from 'fs';
import CustomError from './CustomError';
import config from '../config';

cloudinary.config({
  cloud_name: config.cloudinary.cloudName,
  api_key: config.cloudinary.apiKey,
  api_secret: config.cloudinary.apiSecret,
});

export type CloudinaryResourceType = 'image' | 'video' | 'raw' | 'auto';

const CLOUDINARY_PROJECT_FOLDER = 'mash_discovery';

const getCloudinaryFolder = (resourceType: CloudinaryResourceType): string => {
  if (resourceType === 'video') return `${CLOUDINARY_PROJECT_FOLDER}/video`;
  if (resourceType === 'raw') return `${CLOUDINARY_PROJECT_FOLDER}/raw`;
  return `${CLOUDINARY_PROJECT_FOLDER}/images`;
};

const getPublicId = (cloudinaryPublicId: string): string =>
  cloudinaryPublicId.split('/').pop() ?? cloudinaryPublicId;

const getDestroyPublicId = (
  publicId: string,
  resourceType: CloudinaryResourceType
): string => {
  if (publicId.includes('/')) return publicId;
  return `${getCloudinaryFolder(resourceType)}/${publicId}`;
};

export const uploadCloudinary = async (filePath: string): Promise<{ public_id: string; secure_url: string }> => {
  try {
    if (!filePath || !fs.existsSync(filePath)) {
      throw new CustomError(400, 'Image file path is missing or invalid');
    }

    const cloudinaryResponse = await cloudinary.uploader.upload(filePath, {
      resource_type: 'image',
      folder: getCloudinaryFolder('image'),
      quality: 'auto:good',
      fetch_format: 'auto',
      width: 1280,
      crop: 'limit',
    });

    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    return {
      public_id: getPublicId(cloudinaryResponse.public_id),
      secure_url: cloudinaryResponse.secure_url,
    };
  } catch (error: any) {
    if (filePath && fs.existsSync(filePath)) {
      try {
        fs.unlinkSync(filePath);
      } catch (e) {}
    }

    throw new CustomError(500, `Failed to upload image: ${error?.message ?? 'Unknown error'}`);
  }
};

export const extractPublicIdFromUrl = (url: string): string | null => {
  if (!url || typeof url !== 'string' || !url.includes('cloudinary.com')) return null;
  try {
    const parts = url.split('/upload/');
    if (parts.length < 2 || !parts[1]) return null;
    let path: string = parts[1];
    path = path.replace(/^v\d+\//, '');
    const dotIdx = path.lastIndexOf('.');
    if (dotIdx !== -1) {
      path = path.substring(0, dotIdx);
    }
    return path || null;
  } catch (e) {
    return null;
  }
};

export const deleteCloudinary = async (
  publicId: string,
  resourceType: CloudinaryResourceType = 'image'
): Promise<unknown> => {
  if (!publicId) return null;
  try {
    return await cloudinary.uploader.destroy(getDestroyPublicId(publicId.trim(), resourceType), {
      resource_type: resourceType,
    });
  } catch (error: any) {
    console.error(`Failed to delete file ${publicId} from Cloudinary:`, error?.message);
    return null;
  }
};

export const deleteCloudinaryFromUrl = async (
  url: string,
  resourceType: CloudinaryResourceType = 'image'
): Promise<unknown> => {
  const publicId = extractPublicIdFromUrl(url);
  if (publicId) {
    return deleteCloudinary(publicId, resourceType);
  }
  return null;
};

export const deleteMultipleCloudinary = async (
  publicIds: string[],
  resourceType: CloudinaryResourceType = 'image'
): Promise<void> => {
  if (!publicIds || publicIds.length === 0) return;

  const validIds = publicIds.filter((id) => typeof id === 'string' && id.trim().length > 0);
  if (validIds.length === 0) return;

  const formattedIds = validIds.map((pid) => getDestroyPublicId(pid.trim(), resourceType));

  try {
    await cloudinary.api.delete_resources(formattedIds, { resource_type: resourceType });
  } catch (err: any) {
    await Promise.allSettled(
      formattedIds.map((id) =>
        cloudinary.uploader.destroy(id, { resource_type: resourceType }).catch((e) => console.error(e))
      )
    );
  }
};

export const deleteMultipleCloudinaryFromUrls = async (
  urls: string[],
  resourceType: CloudinaryResourceType = 'image'
): Promise<void> => {
  if (!urls || urls.length === 0) return;
  const publicIds = urls
    .map((u) => extractPublicIdFromUrl(u))
    .filter((id): id is string => Boolean(id));
  if (publicIds.length > 0) {
    await deleteMultipleCloudinary(publicIds, resourceType);
  }
};


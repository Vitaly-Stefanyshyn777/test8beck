/// <reference types="node" />
/// <reference types="node" />
import { UploadApiResponse, UploadApiOptions } from 'cloudinary';
export declare class UploadService {
    constructor();
    uploadBuffer(fileBuffer: Buffer, options?: UploadApiOptions): Promise<UploadApiResponse>;
    uploadByUrl(fileUrl: string, options?: UploadApiOptions): Promise<UploadApiResponse>;
}

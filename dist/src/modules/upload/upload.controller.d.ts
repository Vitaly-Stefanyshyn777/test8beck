/// <reference types="multer" />
import { UploadService } from './upload.service';
export declare class UploadController {
    private readonly uploads;
    constructor(uploads: UploadService);
    upload(file: Express.Multer.File): Promise<{
        url: string;
        publicId: string;
    }>;
    uploadByUrl(url: string): Promise<{
        url: string;
        publicId: string;
    }>;
}

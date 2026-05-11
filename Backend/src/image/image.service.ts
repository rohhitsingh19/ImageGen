import { Injectable, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { ConfigService } from '@nestjs/config';
import { Model } from 'mongoose';
import axios from 'axios';
import FormData from 'form-data';
import { v2 as cloudinary } from 'cloudinary';
import { User, UserDocument } from '../schemas/user.schema';
import { Image, ImageDocument } from '../schemas/image.schema';
import { GenerateImageDto } from './dto/generate-image.dto';

@Injectable()
export class ImageService {
  private readonly logger = new Logger(ImageService.name);

  constructor(
    @InjectModel(User.name) private userModel: Model<UserDocument>,
    @InjectModel(Image.name) private imageModel: Model<ImageDocument>,
    private configService: ConfigService,
  ) {
    cloudinary.config({
      cloud_name: this.configService.get<string>('cloudinary.cloudName'),
      api_key: this.configService.get<string>('cloudinary.apiKey'),
      api_secret: this.configService.get<string>('cloudinary.apiSecret'),
    });
  }

  async generateImage(generateImageDto: GenerateImageDto, userId: string) {
    try {
      const { prompt } = generateImageDto;

      const user = await this.userModel.findById(userId);

      if (!user || !prompt) {
        return { success: false, message: 'Missing Details' };
      }

      if (user.creditBalance <= 0) {
        return {
          success: false,
          message: 'No Credit Balance',
          creditBalance: user.creditBalance
        };
      }

      const formData = new FormData();
      formData.append('prompt', prompt);

      const clipdropKey = this.configService.get<string>('clipdrop.apiKey');
      
      const { data } = await axios.post('https://clipdrop-api.co/text-to-image/v1',
        formData,
        {
          headers: {
            'x-api-key': clipdropKey || process.env.CLIPDROP_API,
            ...formData.getHeaders(),
          },
          responseType: 'arraybuffer'
        }
      );

      const base64Image = Buffer.from(data, 'binary').toString('base64');
      const resultImage = `data:image/png;base64,${base64Image}`;

      // Upload to Cloudinary
      const uploadResult = await cloudinary.uploader.upload(resultImage, {
        folder: 'imagegen',
      });

      // Save to MongoDB
      const newImage = new this.imageModel({
        url: uploadResult.secure_url,
        prompt,
        user: user._id,
      });
      await newImage.save();

      // Deduct credit
      await this.userModel.findByIdAndUpdate(user._id, { creditBalance: user.creditBalance - 1 });

      return {
        success: true,
        message: "Image Generated",
        creditBalance: user.creditBalance - 1,
        resultImage: uploadResult.secure_url // returning Cloudinary URL instead of base64
      };

    } catch (error) {
      this.logger.error(`Error generating image: ${error.message}`, error.stack);
      return { success: false, message: error.message };
    }
  }

  async getUserImages(userId: string) {
    try {
      const images = await this.imageModel.find({ user: userId }).sort({ createdAt: -1 });
      return { success: true, images };
    } catch (error) {
      this.logger.error(`Error fetching user images: ${error.message}`, error.stack);
      return { success: false, message: error.message };
    }
  }

  async getAllImages() {
    try {
      const images = await this.imageModel.find().populate('user', 'name').sort({ createdAt: -1 });
      return { success: true, images };
    } catch (error) {
      this.logger.error(`Error fetching all images: ${error.message}`, error.stack);
      return { success: false, message: error.message };
    }
  }
}

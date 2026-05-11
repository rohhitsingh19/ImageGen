import { Controller, Post, Body, UseGuards, HttpCode, HttpStatus, Get } from '@nestjs/common';
import { ImageService } from './image.service';
import { GenerateImageDto } from './dto/generate-image.dto';
import { AuthGuard } from '../auth/auth.guard';
import { UserId } from '../auth/auth.decorator';

@Controller('image')
export class ImageController {
  constructor(private readonly imageService: ImageService) {}

  @Post('generate-image')
  @UseGuards(AuthGuard)
  @HttpCode(HttpStatus.OK)
  generateImage(
    @Body() generateImageDto: GenerateImageDto,
    @UserId() userId: string,
  ) {
    return this.imageService.generateImage(generateImageDto, userId);
  }

  @Get('my-images')
  @UseGuards(AuthGuard)
  getUserImages(@UserId() userId: string) {
    return this.imageService.getUserImages(userId);
  }

  @Get('all-images')
  getAllImages() {
    return this.imageService.getAllImages();
  }
}

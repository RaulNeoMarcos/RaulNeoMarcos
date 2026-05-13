// image-fallback.pipe.ts
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'imageFallback',
  standalone: true
})
export class ImageFallbackPipe implements PipeTransform {
  transform(value: string | null | undefined, fallbackUrl: string = 'https://thumbs.dreamstime.com/b/constru%C3%A7%C3%A3o-abstrata-da-casa-3488694.jpg'): string {
    if (!value || value === '' || value === 'null' || value === 'undefined') {
      return fallbackUrl;
    }
    return value;
  }
}
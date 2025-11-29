import { Pipe, PipeTransform } from '@angular/core';
import { environment } from '../../../environments/environment';

@Pipe({
  name: 'imageUrl',
  standalone: true
})
export class ImageUrlPipe implements PipeTransform {

  private readonly baseUrl = environment.apiUrl;

  transform(relativePath: string | null | undefined): string {
    if (!relativePath) {
      return '';
    }

    if (relativePath.startsWith('http://') || relativePath.startsWith('https://')) {
      return relativePath;
    }

    return `${this.baseUrl}${relativePath.startsWith('/') ? '' : '/'}${relativePath}`;

  }

}

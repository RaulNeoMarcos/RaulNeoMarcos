import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-image-gallery',
  standalone: true,  // Adicione esta linha
  imports: [CommonModule],  // Adicione imports
  templateUrl: './image-gallery.component.html',
  styleUrls: ['./image-gallery.component.scss']
})
export class ImageGalleryComponent implements OnInit {
  @Input() images: string[] = [];
  currentImageIndex = 0;
  showModal = false;

  constructor() { }

  ngOnInit(): void {
    if (this.images.length === 0) {
      this.images = ['assets/default-property.jpg'];
    }
  }

  selectImage(index: number): void {
    this.currentImageIndex = index;
  }

  openModal(): void {
    this.showModal = true;
  }

  closeModal(): void {
    this.showModal = false;
  }

  nextImage(): void {
    if (this.currentImageIndex < this.images.length - 1) {
      this.currentImageIndex++;
    } else {
      this.currentImageIndex = 0;
    }
  }

  prevImage(): void {
    if (this.currentImageIndex > 0) {
      this.currentImageIndex--;
    } else {
      this.currentImageIndex = this.images.length - 1;
    }
  }
}
import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { IonIcon } from '@ionic/angular/standalone';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-screen',
  templateUrl: './screen.component.html',
  styleUrls: ['./screen.component.scss'],
  imports: [CommonModule, FormsModule, IonIcon, RouterLink],
})
export class ScreenComponent implements OnInit {
  // Stream Configuration
  fps: number = 30;
  quality: number = 85;
  scale: number = 0.8;

  backendBaseUrl = environment.production ? environment.baseUrl : '';

  // App State
  isTestingMode: boolean = true;
  isApplyingSettings: boolean = false;
  isCapturing: boolean = false;

  // Preview Images
  screenSrc = !this.isTestingMode
    ? this.makeSrc()
    : '../../../assets/on-testing.png';

  // Notifications
  notificationMessage: string = '';
  showNotification: boolean = false;

  constructor() {}

  ngOnInit(): void {
    // Initialize component
  }

  // Apply settings button click
  applySettings(): void {
    this.isApplyingSettings = true;
    if (!this.isTestingMode) {
      this.screenSrc = this.makeSrc();
    }
    // Simulate API call delay
    setTimeout(() => {
      this.isApplyingSettings = false;
      this.showNotificationMessage('Stream settings applied successfully');
    }, 800);
  }

  // Capture screenshot
  captureScreen(): void {
    this.isCapturing = true;
    const url = `${this.backendBaseUrl}/capture?quality=95&scale=1&_=${Date.now()}`;
    const a = document.createElement('a');
    a.href = url;
    a.download = '';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    // Simulate capture delay
    setTimeout(() => {
      this.isCapturing = false;
      this.showNotificationMessage('Screenshot captured to clipboard');
    }, 600);
  }

  // Toggle testing mode
  toggleTestingMode(): void {
    this.isTestingMode = !this.isTestingMode;

    if (this.isTestingMode) {
      this.screenSrc = '../../../assets/on-testing.png';
      this.showNotificationMessage('Testing mode enabled - Previewing changes');
    } else {
      this.screenSrc = this.makeSrc();
      this.showNotificationMessage('Live streaming activated');
    }
  }

  // Update FPS value
  updateFps(event: any): void {
    this.fps = event.target.value;
  }

  // Update Quality value
  updateQuality(event: any): void {
    this.quality = event.target.value;
  }

  // Update Scale value
  updateScale(event: any): void {
    this.scale = event.target.value;
  }

  makeSrc() {
    return `${this.backendBaseUrl}/stream?fps=${this.fps}&quality=${this.quality}&scale=${
      this.scale
    }&_=${Date.now()}`;
  }

  // Show notification message
  private showNotificationMessage(message: string): void {
    this.notificationMessage = message;
    this.showNotification = true;

    // Auto-hide notification after 3 seconds
    setTimeout(() => {
      this.showNotification = false;
    }, 3000);
  }

  // Get status text
  getStatusText(): string {
    return this.isTestingMode ? 'TESTING MODE' : 'LIVE STREAMING';
  }

  // Get testing button text
  getTestingButtonText(): string {
    return this.isTestingMode ? 'Go Live' : 'Testing Mode';
  }

  // Get testing button icon
  getTestingButtonIcon(): string {
    return this.isTestingMode
      ? 'radio-outline' // Go Live / Broadcasting
      : 'flask-outline'; // Testing Mode
  }

  // Get testing button class
  getTestingButtonClass(): string {
    return this.isTestingMode ? 'primary' : 'warning';
  }
}

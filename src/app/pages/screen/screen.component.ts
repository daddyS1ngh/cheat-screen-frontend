import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-screen',
  templateUrl: './screen.component.html',
  styleUrls: ['./screen.component.scss'],
  imports: [CommonModule, FormsModule],
})
export class ScreenComponent implements OnInit {
  fps = 15;
  quality = 60;
  scale = 0.5;

  // if backend runs on same origin, just use /stream
  // for dev (angular served from localhost:4200), use proxy or full url like http://localhost:5109/stream
  // keep it relative so that in production (served by backend) it works.
  streamSrc = this.makeSrc();

  isTesting: boolean = true;

  makeSrc() {
    return `/stream?fps=${this.fps}&quality=${this.quality}&scale=${
      this.scale
    }&_=${Date.now()}`;
  }

  apply() {
    this.streamSrc = this.makeSrc();
  }
  constructor() {}

  ngOnInit() {}

  toggleTesting() {
    this.isTesting = !this.isTesting;
  }

  capture() {
    const url = `/capture?quality=95&scale=1&_=${Date.now()}`;
    const a = document.createElement('a');
    a.href = url;
    a.download = '';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }
}

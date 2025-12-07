import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-pages',
  templateUrl: './pages.component.html',
  styleUrls: ['./pages.component.scss'],
  imports: [CommonModule, FormsModule]
})
export class PagesComponent  implements OnInit {

  fps = 15;
  quality = 60;
  scale = 0.6;

  // if backend runs on same origin, just use /stream
  // for dev (angular served from localhost:4200), use proxy or full url like http://localhost:5109/stream
  // keep it relative so that in production (served by backend) it works.
  streamSrc = this.makeSrc();

  makeSrc() {
    return `/stream?fps=${this.fps}&quality=${this.quality}&scale=${this.scale}&_=${Date.now()}`;
  }

  apply() {
    this.streamSrc = this.makeSrc();
  }
  constructor() { }

  ngOnInit() {}

}

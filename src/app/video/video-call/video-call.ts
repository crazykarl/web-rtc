import { Component, inject, Signal, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { WebRtc } from '../../web-rtc';
import { ClipboardModule } from '@angular/cdk/clipboard';
import { MatButton } from '@angular/material/button';
import { NgClass } from '@angular/common';



@Component({
  selector: 'app-video-call',
  imports: [ClipboardModule, MatButton, NgClass],
  templateUrl: './video-call.html',
  styleUrl: './video-call.scss'
})
export class VideoCall {
  private route = inject(ActivatedRoute);
  private rtc: WebRtc;
  readonly callId: string;
  public localStream: MediaStream = new MediaStream();
  public remoteStream: MediaStream = new MediaStream();
  readonly remoteVideo:Signal<boolean>;
  readonly localVideo:Signal<boolean>;
  public callUrl: string = '';
  public tracks: string[] = [];
  constructor(rtc: WebRtc, private router: Router) {
    this.callId = this.route.snapshot.paramMap.get('id') ?? '';
    const url = new URL(location.href);
    this.callUrl = `${url.protocol}//${url.host}/video/join/${this.callId}`
    this.rtc = rtc;
    this.localStream = rtc.localStream;
    this.remoteStream = rtc.remoteStream;
    // this.remoteStream.onaddtrack = ((e: MediaStreamTrackEvent) => {
    //   this.remoteVideo = this.remoteStream.getVideoTracks().length > 0;
    // });
    // this.remoteStream.onremovetrack = () => {
    //   this.remoteVideo = this.remoteStream.getVideoTracks().length > 0;
    // };
    // this.localStream.onaddtrack = () => {
    //   this.localVideo = this.localStream.getVideoTracks().length > 0;
    // };
    // this.localStream.onremovetrack = () => {
    //   this.localVideo = this.localStream.getVideoTracks().length > 0;
    // };
    this.localVideo = this.rtc.localVideo;
    this.remoteVideo = this.rtc.remoteVideo;
    
  }


  public showTracks = () => {
    this.tracks = [];
    this.localStream.getTracks().forEach(t => {
      this.tracks.push(`local :: ${t.kind} (${t.id})`);
    });
    this.remoteStream.getTracks().forEach(t => {
      this.tracks.push(`remote :: ${t.kind} (${t.id})`);
    });
  }
}

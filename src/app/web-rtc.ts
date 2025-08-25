import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class WebRtc {
  private servers = {
    iceServers: [{
      urls: ['stun:stun1.l.google.com:19302']
    }],
    iceCandidatePoolSize: 10
  };
  private _localvideo = signal(false);
  private _remotevideo = signal(false);
  public localStream: MediaStream = new MediaStream();
  public remoteStream: MediaStream = new MediaStream();
  //public localVideo: boolean =false;
  //public remoteVideo: boolean = false;
  readonly localVideo = this._localvideo.asReadonly();
  readonly remoteVideo = this._remotevideo.asReadonly();
  public pc: RTCPeerConnection;
  constructor() {
    this.pc = new RTCPeerConnection(this.servers);

    // Media tracks have to be added prior to making and offer or answer, so add them here.
    navigator.mediaDevices.enumerateDevices().then(async devices => {
      let audio = devices.some(d => d.kind == 'audioinput');
      let video = devices.some(d => d.kind == 'videoinput');
      const localStream = await navigator.mediaDevices.getUserMedia({ video: video, audio: audio });
      localStream.getTracks().forEach(track => {
        this.pc.addTrack(track, localStream);
        if(track.kind == 'video')
          this._localvideo.set(true);
      });
      this.localStream = localStream;
    });

    this.pc.ontrack = event =>{
      event.streams[0].getTracks().forEach(track =>{
        this.remoteStream?.addTrack(track);
        if(track.kind =='video'){
          this._remotevideo.set(true);
        }
      });
    }



  }
}

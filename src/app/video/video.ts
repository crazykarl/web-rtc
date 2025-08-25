import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { WebRtc } from '../web-rtc';
import { Firestore, collectionData, collection, addDoc, doc, onSnapshot, DocumentReference, getDoc, setDoc, updateDoc } from '@angular/fire/firestore';
import { trace } from '@angular/fire/performance';
import { TrackInfo } from '../models/TrackInfo.interface';
import { Offer } from '../models/offer.interface';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-video',
  imports: [FormsModule, RouterLink, MatButtonModule],
  templateUrl: './video.html',
  styleUrl: './video.scss'
})
export class Video {



 /*
  private rtc: WebRtc;
  private firestore: Firestore;
  public localVideo: MediaStream | null = null;
  public remoteVideo: MediaStream | null = null;
  public callId: string = '';
  public localTrackInfo: TrackInfo[] = [];
  public remoteTrackInfo: TrackInfo[] = [];

  constructor(rtc: WebRtc, firestore: Firestore) {
    this.rtc = rtc;
    this.firestore = firestore;
  }

  public start = async () => {

    var devices = await navigator.mediaDevices.enumerateDevices();
    let audio = devices.some(d => d.kind == 'audioinput');
    let video = devices.some(d => d.kind == 'videoinput');

    const localStream = await navigator.mediaDevices.getUserMedia({ video: video, audio: audio });
    const remoteStream = new MediaStream();

    localStream.getTracks().forEach((track) => {
      this.rtc.pc.addTrack(track, localStream);
    });

    this.localTrackInfo = localStream.getTracks().map<TrackInfo>(t => {
      return { id: t.id, kind: t.kind }
    });

    this.rtc.pc.ontrack = event => {
      event.streams[0].getTracks().forEach(track => {
        remoteStream.addTrack(track);
      });
      const rt: TrackInfo[] = [];
      remoteStream.getTracks().forEach(t => {
        rt.push({ id: t.id, kind: t.kind });
      });
      this.remoteTrackInfo = rt;
    };

    this.localVideo = localStream;
    this.remoteVideo = remoteStream;

  };

  public call = async () => {
    const cc = collection(this.firestore, 'calls');
    const callDoc = await addDoc(cc, {});
    const offerCandidates = collection(callDoc, 'offerCandidates');
    const answerCandidates = collection(callDoc, 'answerCandidates');

    this.rtc.pc.onicecandidate = event => {
      event.candidate && addDoc(offerCandidates, event.candidate.toJSON());
    };

    const offerDescription = await this.rtc.pc.createOffer({offerToReceiveVideo:true, offerToReceiveAudio:true});
    await this.rtc.pc.setLocalDescription(offerDescription);
    const offer = {
      sdp: offerDescription.sdp,
      type: offerDescription.type
    };

    this.callId = callDoc.id;


    onSnapshot(callDoc, (snapshot) => {
      const data: any = snapshot.data();
      const x = <Offer|null>data?.answer;
      if (!this.rtc.pc.currentRemoteDescription && data?.answer) {
        const answerDescription = new RTCSessionDescription(data.answer);
        this.rtc.pc.setRemoteDescription(answerDescription);
      }
    });

    onSnapshot(answerCandidates, (snapshot) => {
      snapshot.docChanges().forEach((change) => {
        const data = change.doc.data();
        console.log(change.type);
        console.log('answer: ', data);
        //  if(!data.hasOwnProperty('answer'))
        //   return;
        if (!this.rtc.pc.currentRemoteDescription && data['answer']) {
          //const answerDescription = new RTCSessionDescription();
          this.rtc.pc.setRemoteDescription(data['answer']);
        }
        const candidate = new RTCIceCandidate(data);
        this.rtc.pc.addIceCandidate(candidate);
      });
    });
    updateDoc(callDoc, { offer });
  };

  public answer = async () => {
    const docRef = await doc(this.firestore, 'calls', this.callId ?? '');

    const answerCandidates = collection(docRef, 'answerCandidates');
    const offerCandidates = collection(docRef, 'offerCandidates');
    this.rtc.pc.onicecandidate = event => {
      event.candidate && addDoc(answerCandidates, event.candidate.toJSON());
    };

    const callDoc = await getDoc(docRef);
    const offerDescription = callDoc?.data()?.['offer'];
    await this.rtc.pc.setRemoteDescription(new RTCSessionDescription(offerDescription));

    const answerDescription = await this.rtc.pc.createAnswer();
    await this.rtc.pc.setLocalDescription(answerDescription);

    const answer = {
      type: answerDescription.type,
      sdp: answerDescription.sdp
    };
    updateDoc(docRef, { answer });

    console.log(answer);
    onSnapshot(offerCandidates, (snapshot) => {
      snapshot.docChanges().forEach((change) => {
        console.log(change);
        if (change.type === 'added') {
          let data = change.doc.data();
          this.rtc.pc.addIceCandidate(new RTCIceCandidate(data));
        }
      });
    });

  };

  public test() {
    var x = 1;
  }*/

}

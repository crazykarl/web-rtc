import { Injectable } from '@angular/core';
import { addDoc, collection, doc, Firestore, getDoc, onSnapshot, updateDoc } from '@angular/fire/firestore';
import { WebRtc } from './web-rtc';

@Injectable({
  providedIn: 'root'
})
export class AnswerService {
  private rtc:WebRtc;
  private firestore:Firestore;
  constructor(firestore:Firestore, rtc:WebRtc){
    this.firestore = firestore
    this.rtc = rtc;
  }

  public Answer = async (id:string)=>{
    const docRef = await doc(this.firestore, 'calls', id);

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
}

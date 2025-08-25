import { Injectable } from '@angular/core';
import { addDoc, collection, Firestore, onSnapshot, updateDoc } from '@angular/fire/firestore';
import { WebRtc } from './web-rtc';
import { Offer } from './models/offer.interface';

@Injectable({
  providedIn: 'root'
})
export class CallService {
  private firestore:Firestore;
  private rtc:WebRtc;

  constructor(firestore: Firestore, rtc:WebRtc) {
    this.firestore = firestore;
    this.rtc = rtc;
  }

    public Call = async ()=>{


  
  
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

    let id = callDoc.id;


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

    return id;
  };

}

import { Injectable } from '@angular/core';
import { addDoc, collection, CollectionReference, doc, DocumentData, DocumentReference, Firestore, onSnapshot, updateDoc } from '@angular/fire/firestore';
import { Answer, Offer } from './models/offer.interface';
import { WebRtc } from './web-rtc';

@Injectable({
  providedIn: 'root'
})
export class CallService {

  private firestore: Firestore;
  private rtc:WebRtc;
  private callDoc: DocumentReference<DocumentData, DocumentData> | null = null;
  private answerCandidates: CollectionReference<DocumentData, DocumentData> | null = null;
  private offerCandidates: CollectionReference<DocumentData, DocumentData> | null = null;
  private answerCallback: AnswerCallback | null = null;
  private iceCandidateCallback: IceCandidateCallback | null = null;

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

  public createOffer = async (offer: Offer) => {
    const cc = collection(this.firestore, 'calls');
    this.callDoc = await addDoc(cc, {});
    this.offerCandidates = collection(this.callDoc, 'offerCandidates');
    this.answerCandidates = collection(this.callDoc, 'answerCandidates');

    onSnapshot(this.callDoc, (snapshot) => {
      const data: any = snapshot.data();
      if (data['answer']) {
        const answer: Answer = <Answer>data['answer'];
        if (this.answerCallback)
          this.answerCallback(answer);
      }
    });
    onSnapshot(this.answerCandidates, (snapshot) => {
      snapshot.docChanges().forEach(change => {
        const data = change.doc.data();
        const candidate = new RTCIceCandidate(data);
        if (this.iceCandidateCallback)
          this.iceCandidateCallback(candidate);
      });
    });



    updateDoc(this.callDoc, { offer });

    return this.callDoc.id;
  }

  public answerCall = async (id:string)=>{
    this.callDoc = await doc(this.firestore, 'calls', id);
    this.offerCandidates = collection(this.callDoc, 'offerCandidates');
    this.answerCandidates = collection(this.callDoc,'answerCandidates');


  }

  public onAnswer = (callback: AnswerCallback): void => {
    this.answerCallback = callback;
  }
  public onIceCandidate = (callback: IceCandidateCallback) => {
    this.iceCandidateCallback = callback;
  }


  constructor(firestore: Firestore, rtc:WebRtc) {
    this.firestore = firestore;
    this.rtc = rtc;
  }
}

type IceCandidateCallback = (candidate: RTCIceCandidate) => void;
type AnswerCallback = (answer: Answer) => void;

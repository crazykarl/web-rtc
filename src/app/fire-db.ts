import { Injectable } from '@angular/core';
import { Firestore } from '@angular/fire/firestore';

@Injectable({
  providedIn: 'root'
})
export class FireDb {

  private firestore:Firestore;
  constructor(firestore:Firestore){
    this.firestore = firestore;
  }

  public create = ()=>{
    
  }
}

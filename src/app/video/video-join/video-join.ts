import { Component, inject } from '@angular/core';
import { AnswerService } from '../../answer.service';
import { ActivatedRoute, Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-video-join',
  imports: [MatButtonModule],
  templateUrl: './video-join.html',
  styleUrl: './video-join.scss'
})
export class VideoJoin {
  private answer:AnswerService;
  public callId:string;
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  constructor(ans:AnswerService){
    this.answer=ans;
    this.callId = this.route.snapshot.paramMap.get('id')??'';
  };


  public Join = async() => {
    await this.answer.Answer(this.callId);
    this.router.navigate(['/video/call', this.callId]);
  }
}

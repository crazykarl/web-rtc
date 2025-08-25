import { Component, inject } from '@angular/core';
import { CallService } from '../../call.service';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-video-create',
  imports: [MatButtonModule],
  templateUrl: './video-create.html',
  styleUrl: './video-create.scss'
})
export class VideoCreate {
  private callService: CallService;
  private router = inject(Router);
  constructor(call: CallService) {
    this.callService = call;
  }
  public Call = async () =>{
    const id = await this.callService.Call();
    this.router.navigate(['/video/call', id]);

  };
}

import { Component } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-about',
  imports: [MatButton, RouterLink],
  templateUrl: './about.html',
  styleUrl: './about.scss'
})
export class About {

}

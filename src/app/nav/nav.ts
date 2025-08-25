import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-nav',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './nav.html',
  styleUrl: './nav.scss'
})
export class Nav {
  private route = inject(ActivatedRoute);
  constructor(){
    const snapshot = this.route.snapshot;
    console.log({
      url: snapshot.url,
      params: snapshot.params,
      queryParams: snapshot.queryParams
    })
  }
}

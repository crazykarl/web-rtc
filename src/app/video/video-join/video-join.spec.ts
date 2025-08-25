import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VideoJoin } from './video-join';

describe('VideoJoin', () => {
  let component: VideoJoin;
  let fixture: ComponentFixture<VideoJoin>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VideoJoin]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VideoJoin);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

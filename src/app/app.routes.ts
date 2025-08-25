import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Video } from './video/video';
import { About } from './about/about';
import { VideoCreate } from './video/video-create/video-create';
import { VideoJoin } from './video/video-join/video-join';
import { VideoCall } from './video/video-call/video-call';
export const routes: Routes = [
    {
        path:'home',
        component: Home
    },
    {
        path: 'video',
        component: Video
    },
    {
        path: 'video/create',
        component: VideoCreate
    },
    {
        path: 'video/join/:id',
        component: VideoJoin
    },
    {
        path: 'video/call/:id',
        component: VideoCall
    },
    {
        path: 'about',
        component: About
    },
    {
        path:'**',
        redirectTo: '/home'
    }

];

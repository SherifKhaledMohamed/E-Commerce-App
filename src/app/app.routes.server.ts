import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  { path:'login',renderMode: RenderMode.Prerender},
  { path:'register',renderMode: RenderMode.Prerender},
  { path:'forget',renderMode: RenderMode.Prerender},

  { path:'cart',renderMode: RenderMode.Client},
  { path:'wishlist',renderMode: RenderMode.Server},
  { path:'allorders',renderMode: RenderMode.Server},
  { path:'checkout/:id',renderMode: RenderMode.Server},


  { path:'',renderMode: RenderMode.Server},
  { path:'shop',renderMode: RenderMode.Server},
  { path:'shop/:slug/:id',renderMode: RenderMode.Server},
  { path:'brands',renderMode: RenderMode.Server},
  { path:'brands/:slug/:id',renderMode: RenderMode.Server},
  { path:'categories',renderMode: RenderMode.Server},
  { path:'categories/:slug/:id',renderMode: RenderMode.Server},
  
  { path: '**', renderMode: RenderMode.Server }
];

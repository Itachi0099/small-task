import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private readonly postsUrl = 'https://jsonplaceholder.typicode.com/posts';

  constructor(private http: HttpClient) {}

  getUsers(): { id: number; name: string }[] {
    return [
      { id: 1, name: 'Ivy Ionic' },
      { id: 2, name: 'Capacitor Carl' },
      { id: 3, name: 'Angular Alex' },
    ];
  }

  getPosts(): Observable<Post[]> {
    return this.http.get<Post[]>(this.postsUrl);
  }
}

import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';
import { lastValueFrom, throwError } from 'rxjs';


@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit{
  private http = inject(HttpClient)
  protected readonly title = 'Dating app'
  protected members = signal<any>([])


  ngOnInit(): void {
    this.http.get('https://localhost:7045/api/Members').subscribe({
      next: Response => this.members.set(Response),
      error: error => console.log(error),
      
      complete:() => console.log('Task comoleted')
    })
  }

  /**
   * Another method
   * @returns  
   * async ngOnInit() {
    this.members.set(await this.Getmembers)
      
  }
   */

  async Getmembers(){
    try { 
      return lastValueFrom (this.http.get('https://localhost:7045/api/Members'))
    } catch (error) {
      console.log(error)
      throw error
    }
  }

  
}

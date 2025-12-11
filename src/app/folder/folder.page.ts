import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-folder',
  templateUrl: './folder.page.html',
  styleUrls: ['./folder.page.scss'],
  standalone: false,
})
export class FolderPage implements OnInit {
  public folder!: string;
  private activatedRoute = inject(ActivatedRoute);
  constructor() { }

  title = 'タスク登録'
  tasks: { name: string }[] = [
    { name: 'タスク1' },
    { name: 'タスク2' },
    { name: 'タスク3' },
  ];
  task: string = '';
  ionViewWillEnter() {
    // const tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
    // this.tasks = tasks;
    this.tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
  }
  addTask() {
    this.tasks.push({
      name: this.task
    });
    // localStorage.tasks = JSON.stringify(this.tasks);
    localStorage.setItem('tasks', JSON.stringify(this.tasks));
    this.task = '';
  }

  ngOnInit() {
    // this.folder = this.activatedRoute.snapshot.paramMap.get('id') as string;
  }
}

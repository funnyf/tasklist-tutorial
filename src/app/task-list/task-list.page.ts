import { Component, OnInit } from '@angular/core';
import { ActionSheetController, AlertController } from '@ionic/angular';

@Component({
  selector: 'app-task-list',
  templateUrl: './task-list.page.html',
  styleUrls: ['./task-list.page.scss'],
  standalone: false,
})

export class TaskListPage implements OnInit {
  tasks: { name: string }[] = [
    { name: 'タスク1' },
    { name: 'タスク2' },
    { name: 'タスク3' },
  ]

  constructor(
    public actionSheetController: ActionSheetController,
    public alertController: AlertController,
  ) { }

  ngOnInit() {
  }

  ionViewWillEnter() {
    // 画面が表示されるたびに最新のタスク一覧を取得する処理をここに追加できます
    if ('tasks' in localStorage) {
      this.tasks = JSON.parse(localStorage.getItem('tasks')!);
    }
  }

  async changeTask(index: number) {
    const actionSheet = await this.actionSheetController.create({
      header: 'タスクの変更',
      buttons: [
        {
          text: '削除',
          role: 'destructive',
          icon: 'trash',
          handler: () => {
            // console.log('Destructive clicked');
            this.tasks.splice(index, 1);
            localStorage.setItem('tasks', JSON.stringify(this.tasks));
          }
        }, {
          text: '変更',
          icon: 'create',
          handler: () => {
            // console.log('Archive cliked');
            this._renameTask(index);

          }
        }, {
          text: '閉じる',
          icon: 'close',
          role: 'cancel',
          handler: () => {
            console.log('Cancel cliked');

          }
        },
      ]
    });
    await actionSheet.present();
  }
  async _renameTask(index: number) {
    const prompt = await this.alertController.create({
      header: '変更後のタスク',
      inputs: [
        {
          name: 'task',
          placeholder: 'タスク',
          value: this.tasks[index].name,
        },
      ],
      buttons: [
        {
          text: '閉じる'
        },
        {
          text: '保存',
          handler: (data) => {
            this.tasks[index] = { name: data.task };
            localStorage.setItem('tasks', JSON.stringify(this.tasks));
          }
        }
      ]
    });
    prompt.present();
  }


}

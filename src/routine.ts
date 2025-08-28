export class Routine {
  static activityAt(time: string) {
    if (time === '') return 'No Activity';
    if (time >= '7:00' && time < '8:00') return 'Read and Study';
    if (time >= '8:00' && time < '9:00') return 'Have Breakfast';
    return 'Do Exercise';
  }
}
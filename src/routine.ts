export class Routine {
  static activityAt() {
    const dateTime = new Date()
    if (dateTime.getUTCHours() >= 6 && dateTime.getUTCHours() < 7) return 'Do Exercise';
    if (dateTime.getUTCHours() >= 7 && dateTime.getUTCHours() < 8) return 'Read and Study';
    if (dateTime.getUTCHours() >= 8 && dateTime.getUTCHours() < 9) return 'Have Breakfast';
    return 'No Activity';
  }
}
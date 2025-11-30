class Subject {
  constructor() { this.observers = []; }
  subscribe(fn) { this.observers.push(fn); }
  unsubscribe(fn) { this.observers = this.observers.filter(sub => sub !== fn); }
  notify(data) { this.observers.forEach(fn => fn(data)); }
}
module.exports = Subject;
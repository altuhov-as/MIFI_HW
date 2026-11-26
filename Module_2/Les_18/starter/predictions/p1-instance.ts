class PredictionTask {
  done = false

  complete(): void {
    this.done = true
  }
}

const first = new PredictionTask()
const second = new PredictionTask()
first.complete()
console.log(first.done)
console.log(second.done)

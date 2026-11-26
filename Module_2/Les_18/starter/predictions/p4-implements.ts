interface PredictionSender {
  send(text: string): string
}

class PredictionEmail implements PredictionSender {}

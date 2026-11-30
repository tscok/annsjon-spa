export class Api {
  private async makeRequest(
    path: string,
    method: 'GET' | 'POST',
    body?: FormData,
  ) {
    let response: Response
    try {
      response = await fetch(path, { method, body })
    } catch {
      throw new Error(`${method} request to ${path} failed`)
    }
    if (!response.ok) {
      throw new Error(`${method} request to ${path} failed: ${response.status}`)
    }
    return response.json()
  }

  post(path: string, body: FormData) {
    return this.makeRequest(path, 'POST', body)
  }
}


export async function downloadPortfolio() {
  const response = await fetch('/SSK-Actor-Portfolio.pdf')

  if (!response.ok) {
    throw new Error('Unable to load portfolio PDF')
  }

  const blob = await response.blob()
  const url = URL.createObjectURL(blob)

  const link = document.createElement('a')
  link.href = url
  link.download = 'Singireddy-Sai-Kumar-Actor-Portfolio.pdf'

  document.body.appendChild(link)
  link.click()
  link.remove()

  URL.revokeObjectURL(url)
}

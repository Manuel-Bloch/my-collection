export type ContactMessageInput = {
  name: string
  email: string
  message: string
}

export type ContactMessage = ContactMessageInput & {
  id: string
  createdAt: string
}

function isContactMessage(value: unknown): value is ContactMessage {
  return (
    typeof value === 'object' &&
    value !== null &&
    'id' in value &&
    typeof value.id === 'string' &&
    'name' in value &&
    typeof value.name === 'string' &&
    'email' in value &&
    typeof value.email === 'string' &&
    'message' in value &&
    typeof value.message === 'string' &&
    'createdAt' in value &&
    typeof value.createdAt === 'string'
  )
}

export function parseMessages(value: unknown): ContactMessage[] {
  if (!Array.isArray(value) || !value.every(isContactMessage)) {
    throw new Error('Die API hat ungültige Nachrichtendaten zurückgegeben.')
  }

  return value
}
